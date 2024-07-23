from django.contrib import admin
from blog.models import Post, Profile, Tag, Image

# Register your models here.
@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    model = Post
    list_display = ('id','title', 'created', 'updated')
    prepopulated_fields = {'slug': ('title',)}
    list_filter = ('created', 'updated', 'author', 'tags')
    search_fields = (
        "title",
        "subtitle",
        "slug",
        "body",
    )



@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    model = Profile
    list_display = ('user', 'website', 'bio')

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    model = Tag
    list_display = ('name',)

@admin.register(Image)
class ImageAdmin(admin.ModelAdmin):
    model = Image
    list_display = ("image", "caption", "created", "profile")