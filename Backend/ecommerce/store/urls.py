from django.urls import path
from . import views

urlpatterns = [
    # Product endpoints
    path('products/', views.product_list, name='product-list'),
    path('products/<int:pk>/', views.product_detail, name='product-detail'),
    path('products/create/', views.product_create, name='product-create'),
    path('products/<int:pk>/update/', views.product_update, name='product-update'),
    path('products/<int:pk>/delete/', views.product_delete, name='product-delete'),
    
    # Category endpoints
    path('categories/', views.category_list, name='category-list'),
    path('categories/<int:pk>/', views.category_detail, name='category-detail'),
    
    # Brand endpoints
    path('brands/', views.brand_list, name='brand-list'),
    path('brands/<int:pk>/', views.brand_detail, name='brand-detail'),
    
    # Review endpoints
    path('products/<int:product_id>/reviews/', views.product_reviews, name='product-reviews'),
    path('products/<int:product_id>/reviews/create/', views.create_review, name='create-review'),
    
    # Cart endpoints
    path('cart/', views.cart_detail, name='cart-detail'),
    path('cart/add/', views.add_to_cart, name='add-to-cart'),
    path('cart/items/<int:item_id>/', views.update_cart_item, name='update-cart-item'),
    path('cart/items/<int:item_id>/remove/', views.remove_cart_item, name='remove-cart-item'),
    
    # Order endpoints
    path('orders/', views.order_list, name='order-list'),
    path('orders/create/', views.create_order, name='create-order'),
    path('orders/<int:order_id>/', views.order_detail, name='order-detail'),
    
    # Wishlist endpoints
    path('wishlist/', views.wishlist_items, name='wishlist-items'),
    path('wishlist/toggle/<int:product_id>/', views.toggle_wishlist, name='toggle-wishlist'),
    
    # Coupon endpoints
    path('coupons/validate/', views.validate_coupon, name='validate-coupon'),
    
    # Blog endpoints
    path('blog/', views.blog_posts, name='blog-posts'),
    path('blog/<slug:slug>/', views.blog_post_detail, name='blog-post-detail'),
    
    # Newsletter endpoints
    path('newsletter/subscribe/', views.subscribe_newsletter, name='subscribe-newsletter'),
    path('newsletter/unsubscribe/', views.unsubscribe_newsletter, name='unsubscribe-newsletter'),
]