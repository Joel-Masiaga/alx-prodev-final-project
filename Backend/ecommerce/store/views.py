from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, IsAdminUser, AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.db.models import Q, Count, Avg
from django.utils import timezone
from .models import (
    Category, Brand, Product, ProductImage, ProductVariant,
    ProductReview, Wishlist, Cart, CartItem, Order, OrderItem,
    Coupon, BlogPost, BlogCategory, NewsletterSubscriber
)
from .serializers import (
    CategorySerializer, BrandSerializer, ProductSerializer,
    ProductImageSerializer, ProductVariantSerializer,
    ProductReviewSerializer, WishlistSerializer,
    CartSerializer, CartItemSerializer, OrderSerializer,
    OrderItemSerializer, CouponSerializer, BlogPostSerializer,
    BlogCategorySerializer, NewsletterSubscriberSerializer,
    ProductCreateUpdateSerializer, OrderCreateSerializer,
    AddToCartSerializer
)
from users.models import User, Address
from users.serializers import UserProfileSerializer, AddressSerializer
from django.core.paginator import Paginator, PageNotAnInteger, EmptyPage


# Utility Functions
def paginate_queryset(request, queryset):
    page = request.query_params.get('page', 1)
    page_size = request.query_params.get('page_size', 10)
    paginator = Paginator(queryset, page_size)
    try:
        paginated_data = paginator.page(page)
    except PageNotAnInteger:
        paginated_data = paginator.page(1)
    except EmptyPage:
        paginated_data = paginator.page(paginator.num_pages)
    return paginated_data

# Category Views
@api_view(['GET'])
@permission_classes([AllowAny])
def category_list(request):
    """
    List all active product categories
    """
    categories = Category.objects.filter(is_active=True)
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def category_detail(request, pk):
    """
    Retrieve a specific category with its products
    """
    category = get_object_or_404(Category, pk=pk, is_active=True)
    products = Product.objects.filter(category=category, is_active=True)
    
    category_serializer = CategorySerializer(category)
    product_serializer = ProductSerializer(products, many=True)
    
    return Response({
        'category': category_serializer.data,
        'products': product_serializer.data
    })

# Brand Views
@api_view(['GET'])
@permission_classes([AllowAny])
def brand_list(request):
    """
    List all brands
    """
    brands = Brand.objects.all()
    serializer = BrandSerializer(brands, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def brand_detail(request, pk):
    """
    Retrieve a specific brand with its products
    """
    brand = get_object_or_404(Brand, pk=pk)
    products = Product.objects.filter(brand=brand, is_active=True)
    
    brand_serializer = BrandSerializer(brand)
    product_serializer = ProductSerializer(products, many=True)
    
    return Response({
        'brand': brand_serializer.data,
        'products': product_serializer.data
    })

# Product Views
@api_view(['GET'])
@permission_classes([AllowAny])
def product_list(request):
    """
    List all active products with filtering options
    """
    queryset = Product.objects.filter(is_active=True)
    
    # Filtering
    category = request.query_params.get('category')
    if category:
        queryset = queryset.filter(category__id=category)
    
    brand = request.query_params.get('brand')
    if brand:
        queryset = queryset.filter(brand__id=brand)
    
    featured = request.query_params.get('featured')
    if featured and featured.lower() == 'true':
        queryset = queryset.filter(is_featured=True)
    
    new = request.query_params.get('new')
    if new and new.lower() == 'true':
        queryset = queryset.filter(created_at__gte=timezone.now()-timezone.timedelta(days=7))
    
    # Sorting
    sort = request.query_params.get('sort')
    if sort == 'price_asc':
        queryset = queryset.order_by('price')
    elif sort == 'price_desc':
        queryset = queryset.order_by('-price')
    elif sort == 'newest':
        queryset = queryset.order_by('-created_at')
    elif sort == 'popular':
        queryset = queryset.annotate(review_count=Count('reviews')).order_by('-review_count')
    
    serializer = ProductSerializer(queryset, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def product_detail(request, pk):
    """
    Retrieve product details with variants and reviews
    """
    product = get_object_or_404(Product, pk=pk, is_active=True)
    serializer = ProductSerializer(product)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAdminUser])
def product_create(request):
    """
    Create a new product (Admin only)
    """
    serializer = ProductCreateUpdateSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
@permission_classes([IsAdminUser])
def product_update(request, pk):
    """
    Update a product (Admin only)
    """
    product = get_object_or_404(Product, pk=pk)
    serializer = ProductCreateUpdateSerializer(product, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAdminUser])
def product_delete(request, pk):
    """
    Delete a product (Admin only)
    """
    product = get_object_or_404(Product, pk=pk)
    product.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

# Product Review Views
@api_view(['GET'])
@permission_classes([AllowAny])
def product_reviews(request, product_id):
    """
    List all approved reviews for a product
    """
    reviews = ProductReview.objects.filter(
        product_id=product_id, 
        is_approved=True
    ).order_by('-created_at')
    serializer = ProductReviewSerializer(reviews, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_review(request, product_id):
    """
    Create a product review (Authenticated users only)
    """
    product = get_object_or_404(Product, pk=product_id)
    
    # Check if user already reviewed this product
    existing_review = ProductReview.objects.filter(
        product=product,
        user=request.user
    ).first()
    
    if existing_review:
        return Response(
            {'detail': 'You have already reviewed this product.'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    serializer = ProductReviewSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(product=product, user=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# Cart Views
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def cart_detail(request):
    """
    Get user's cart with items
    """
    cart, created = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializer(cart)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    """
    Add item to cart
    """
    serializer = AddToCartSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        cart, _ = Cart.objects.get_or_create(user=request.user)
        product = serializer.validated_data['product_id']
        variant = serializer.validated_data.get('variant_id')
        quantity = serializer.validated_data['quantity']
        
        # Check if item already in cart
        cart_item = CartItem.objects.filter(
            cart=cart,
            product=product,
            variant=variant
        ).first()
        
        if cart_item:
            cart_item.quantity += quantity
            cart_item.save()
        else:
            cart_item = CartItem.objects.create(
                cart=cart,
                product=product,
                variant=variant,
                quantity=quantity
            )
        
        return Response(CartSerializer(cart).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_cart_item(request, item_id):
    """
    Update cart item quantity
    """
    cart_item = get_object_or_404(CartItem, pk=item_id, cart__user=request.user)
    quantity = request.data.get('quantity')
    
    if quantity and int(quantity) > 0:
        cart_item.quantity = quantity
        cart_item.save()
        return Response(CartSerializer(cart_item.cart).data)
    else:
        return Response(
            {'quantity': ['Must be a positive integer']},
            status=status.HTTP_400_BAD_REQUEST
        )

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def remove_cart_item(request, item_id):
    """
    Remove item from cart
    """
    cart_item = get_object_or_404(CartItem, pk=item_id, cart__user=request.user)
    cart = cart_item.cart
    cart_item.delete()
    return Response(CartSerializer(cart).data)

# Order Views
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_list(request):
    """
    List user's orders
    """
    orders = Order.objects.filter(user=request.user).order_by('-created_at')
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_order(request):
    """
    Create a new order from cart
    """
    cart = get_object_or_404(Cart, user=request.user)
    if cart.items.count() == 0:
        return Response(
            {'detail': 'Your cart is empty.'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    serializer = OrderCreateSerializer(data=request.data)
    if serializer.is_valid():
        # Create order
        order = Order.objects.create(
            user=request.user,
            shipping_address=serializer.validated_data['shipping_address'],
            billing_address=serializer.validated_data.get('billing_address'),
            payment_method=serializer.validated_data['payment_method'],
            notes=serializer.validated_data.get('notes'),
            status='pending',
            subtotal=cart.subtotal,
            total=cart.subtotal  # Will be updated with shipping, tax, discounts
        )
        
        # Add order items
        for cart_item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=cart_item.product,
                variant=cart_item.variant,
                quantity=cart_item.quantity,
                price=cart_item.product.price
            )
        
        # Clear cart
        cart.items.all().delete()
        
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def order_detail(request, order_id):
    """
    Get order details
    """
    order = get_object_or_404(Order, pk=order_id, user=request.user)
    serializer = OrderSerializer(order)
    return Response(serializer.data)

# Wishlist Views
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def wishlist_items(request):
    """
    Get user's wishlist
    """
    wishlist_items = Wishlist.objects.filter(user=request.user)
    serializer = WishlistSerializer(wishlist_items, many=True)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def toggle_wishlist(request, product_id):
    """
    Add/remove product from wishlist
    """
    product = get_object_or_404(Product, pk=product_id)
    wishlist_item = Wishlist.objects.filter(user=request.user, product=product).first()
    
    if wishlist_item:
        wishlist_item.delete()
        return Response({'detail': 'Removed from wishlist'}, status=status.HTTP_200_OK)
    else:
        Wishlist.objects.create(user=request.user, product=product)
        return Response({'detail': 'Added to wishlist'}, status=status.HTTP_201_CREATED)

# Coupon Views
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def validate_coupon(request):
    """
    Validate coupon code
    """
    code = request.data.get('code')
    if not code:
        return Response(
            {'detail': 'Coupon code is required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    coupon = Coupon.objects.filter(
        code__iexact=code,
        is_active=True,
        valid_from__lte=timezone.now(),
        valid_to__gte=timezone.now()
    ).first()
    
    if coupon:
        serializer = CouponSerializer(coupon)
        return Response(serializer.data)
    else:
        return Response(
            {'detail': 'Invalid or expired coupon code'},
            status=status.HTTP_400_BAD_REQUEST
        )

# Blog Views
@api_view(['GET'])
@permission_classes([AllowAny])
def blog_posts(request):
    """
    List published blog posts
    """
    posts = BlogPost.objects.filter(
        is_published=True,
        published_at__lte=timezone.now()
    ).order_by('-published_at')
    serializer = BlogPostSerializer(posts, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([AllowAny])
def blog_post_detail(request, slug):
    """
    Get blog post details
    """
    post = get_object_or_404(
        BlogPost,
        slug=slug,
        is_published=True,
        published_at__lte=timezone.now()
    )
    serializer = BlogPostSerializer(post)
    return Response(serializer.data)

# Newsletter Views
@api_view(['POST'])
@permission_classes([AllowAny])
def subscribe_newsletter(request):
    """
    Subscribe to newsletter
    """
    email = request.data.get('email')
    if not email:
        return Response(
            {'email': ['This field is required']},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    subscriber, created = NewsletterSubscriber.objects.get_or_create(
        email=email.lower(),
        defaults={'is_active': True}
    )
    
    if not created and subscriber.is_active:
        return Response(
            {'detail': 'This email is already subscribed'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    if not created:
        subscriber.is_active = True
        subscriber.unsubscribed_at = None
        subscriber.save()
    
    serializer = NewsletterSubscriberSerializer(subscriber)
    return Response(serializer.data, status=status.HTTP_201_CREATED)

@api_view(['POST'])
@permission_classes([AllowAny])
def unsubscribe_newsletter(request):
    """
    Unsubscribe from newsletter
    """
    email = request.data.get('email')
    if not email:
        return Response(
            {'email': ['This field is required']},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    subscriber = NewsletterSubscriber.objects.filter(
        email=email.lower(),
        is_active=True
    ).first()
    
    if not subscriber:
        return Response(
            {'detail': 'This email is not subscribed'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    subscriber.is_active = False
    subscriber.unsubscribed_at = timezone.now()
    subscriber.save()
    
    return Response({'detail': 'Successfully unsubscribed'})