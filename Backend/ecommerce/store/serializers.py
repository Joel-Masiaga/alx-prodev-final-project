from rest_framework import serializers
from django.utils import timezone
from .models import (
    Category, Brand, Product, ProductImage, ProductVariant,
    ProductReview, Wishlist, Cart, CartItem, Order, OrderItem,
    Coupon, BlogPost, BlogCategory, NewsletterSubscriber
)
from users.models import User, Address

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            'id', 'name', 'slug', 'description', 'image',
            'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['slug', 'created_at', 'updated_at']

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = [
            'id', 'name', 'slug', 'logo', 'description',
            'website', 'is_featured', 'created_at', 'updated_at'
        ]
        read_only_fields = ['slug', 'created_at', 'updated_at']

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ['id', 'product', 'image', 'alt_text', 'is_feature']
        read_only_fields = ['product']

class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = [
            'id', 'product', 'name', 'value', 'price_adjustment',
            'sku_suffix', 'stock_quantity'
        ]

class ProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    variants = ProductVariantSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)
    brand = BrandSerializer(read_only=True)
    discount_percentage = serializers.SerializerMethodField()
    is_new = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            'id', 'name', 'slug', 'description', 'category', 'brand',
            'price', 'old_price', 'condition', 'stock_quantity', 'sku',
            'is_featured', 'is_active', 'images', 'variants',
            'discount_percentage', 'is_new', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'slug', 'discount_percentage', 'is_new',
            'created_at', 'updated_at'
        ]

    def get_discount_percentage(self, obj):
        return obj.discount_percentage

    def get_is_new(self, obj):
        return obj.is_new

class ProductReviewSerializer(serializers.ModelSerializer):
    user = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())

    class Meta:
        model = ProductReview
        fields = [
            'id', 'product', 'user', 'rating', 'title',
            'comment', 'is_approved', 'created_at', 'updated_at'
        ]
        read_only_fields = ['is_approved', 'created_at', 'updated_at']

class WishlistSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    user = serializers.PrimaryKeyRelatedField(read_only=True)

    class Meta:
        model = Wishlist
        fields = ['id', 'user', 'product', 'created_at']
        read_only_fields = ['user', 'created_at']

class CartItemSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    variant = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.all(),
        required=False,
        allow_null=True
    )
    total_price = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = [
            'id', 'product', 'variant', 'quantity', 'total_price',
            'created_at', 'updated_at'
        ]

    def get_total_price(self, obj):
        return obj.total_price

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)
    subtotal = serializers.SerializerMethodField()
    total_items = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = [
            'id', 'user', 'items', 'total_items', 'subtotal',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['user', 'created_at', 'updated_at']

    def get_subtotal(self, obj):
        return obj.subtotal

    def get_total_items(self, obj):
        return obj.total_items

class OrderItemSerializer(serializers.ModelSerializer):
    product = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    variant = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.all(),
        required=False,
        allow_null=True
    )
    total_price = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = [
            'id', 'product', 'variant', 'quantity',
            'price', 'total_price', 'created_at'
        ]

    def get_total_price(self, obj):
        return obj.total_price

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    user = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    shipping_address = serializers.PrimaryKeyRelatedField(queryset=Address.objects.all())
    billing_address = serializers.PrimaryKeyRelatedField(
        queryset=Address.objects.all(),
        required=False,
        allow_null=True
    )

    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'user', 'status', 'payment_method',
            'payment_status', 'shipping_address', 'billing_address',
            'subtotal', 'shipping_fee', 'tax', 'total', 'notes',
            'items', 'created_at', 'updated_at'
        ]
        read_only_fields = [
            'order_number', 'subtotal',
            'shipping_fee', 'tax', 'total', 'created_at', 'updated_at'
        ]

class CouponSerializer(serializers.ModelSerializer):
    is_valid = serializers.SerializerMethodField()

    class Meta:
        model = Coupon
        fields = [
            'id', 'code', 'description', 'discount_type',
            'discount_value', 'min_order_amount', 'max_discount',
            'valid_from', 'valid_to', 'is_active', 'is_valid',
            'created_at', 'updated_at'
        ]
        read_only_fields = ['is_valid', 'created_at', 'updated_at']

    def get_is_valid(self, obj):
        return obj.is_active and obj.valid_from <= timezone.now() <= obj.valid_to

class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = ['id', 'name', 'slug', 'description']

class BlogPostSerializer(serializers.ModelSerializer):
    author = serializers.PrimaryKeyRelatedField(queryset=User.objects.all())
    categories = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=BlogCategory.objects.all()
    )

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'author', 'excerpt', 'content',
            'featured_image', 'categories', 'is_published',
            'published_at', 'created_at', 'updated_at'
        ]
        read_only_fields = ['slug', 'published_at', 'created_at', 'updated_at']

class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ['id', 'email', 'is_active', 'subscribed_at', 'unsubscribed_at']
        read_only_fields = ['subscribed_at', 'unsubscribed_at']

class ProductCreateUpdateSerializer(serializers.ModelSerializer):
    category = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all())
    brand = serializers.PrimaryKeyRelatedField(queryset=Brand.objects.all(), required=False, allow_null=True)

    class Meta:
        model = Product
        fields = [
            'name', 'description', 'category', 'brand', 'price',
            'old_price', 'condition', 'stock_quantity', 'sku',
            'is_featured', 'is_active'
        ]

class OrderCreateSerializer(serializers.ModelSerializer):
    shipping_address_id = serializers.PrimaryKeyRelatedField(
        queryset=Address.objects.all(),
        source='shipping_address',
        write_only=True
    )
    billing_address_id = serializers.PrimaryKeyRelatedField(
        queryset=Address.objects.all(),
        source='billing_address',
        write_only=True,
        required=False
    )
    coupon_code = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = Order
        fields = [
            'shipping_address_id', 'billing_address_id',
            'payment_method', 'notes', 'coupon_code'
        ]

class AddToCartSerializer(serializers.Serializer):
    product_id = serializers.PrimaryKeyRelatedField(queryset=Product.objects.all())
    variant_id = serializers.PrimaryKeyRelatedField(
        queryset=ProductVariant.objects.all(),
        required=False,
        allow_null=True
    )
    quantity = serializers.IntegerField(min_value=1, default=1)

    def validate(self, data):
        product = data['product_id']
        variant = data.get('variant_id')
        
        if variant and variant.product != product:
            raise serializers.ValidationError("Variant doesn't belong to the selected product")
            
        return data