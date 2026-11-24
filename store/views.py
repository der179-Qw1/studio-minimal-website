from django.shortcuts import render
def index(request): return render(request, 'index.html')
def shop(request): return render(request, 'shop.html')
def accessories(request): return render(request, 'accessories.html')
def favorites(request): return render(request, 'favorites.html')
def auth_page(request): return render(request, 'auth.html')