import { Search, MapPin, ShoppingCart, Menu, Globe, Home, Package, User, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "./Sidebar";

const Header = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarLinks = [
    { title: "Home", url: "/", icon: Home },
    { title: "Products", url: "/products", icon: Package },
    { title: "Login", url: "/login", icon: LogIn },
    { title: "Register", url: "/register", icon: User },
    { title: "Cart", url: "/cart", icon: ShoppingCart },
  ];

  return (
    <header className="bg-nav-background text-nav-foreground sticky top-0  z-50 sm:z-[100] ">
      {/* Main Header */}
      <div className="amazon-container">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img 
                src="/White-Amazon-Logo.png" 
                alt="Amazon" 
                className="h-6 sm:h-8 w-auto pt-1  hover:opacity-90 transition-opacity"
              />
            </Link>
          </div>

          {/* Location Selector */}
          <div className="hidden lg:flex items-center gap-1 hover:bg-amazon-dark-hover px-2 py-1 rounded cursor-pointer transition-colors">
            <MapPin className="w-4 h-4" />
            <div className="text-xs">
              <div className="text-muted-light">Delivering to</div>
              <div className="font-bold">Surat 394210</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div className="flex">
              <select className="bg-input-border text-foreground px-3 py-2 rounded-l border-r border-input-border text-sm hidden sm:block">
                <option>All</option>
                <option>Electronics</option>
                <option>Books</option>
                <option>Fashion</option>
                <option>Home</option>
              </select>
              <div className="flex-1 relative">
                <Input 
                  type="text" 
                  placeholder="Search Amazon.in"
                  className="text-sm sm:text-base h-10 rounded-none border-none bg-background text-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button 
                size="sm" 
                className="h-10 rounded-r rounded-l-none bg-nav-accent hover:bg-amazon-orange-hover text-nav-accent-foreground px-4"
              >
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Language Selector */}
          <div className="hidden md:flex items-center gap-1 hover:bg-amazon-dark-hover px-2 py-1 rounded cursor-pointer transition-colors">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg" 
              alt="IN" 
              className="w-6 h-4"
            />
            <span className="font-bold">EN</span>
            <Globe className="w-3 h-3" />
          </div>

          {/* Account & Lists */}
          <Link to="/login" className="hidden lg:flex flex-col hover:bg-amazon-dark-hover px-2 py-1 rounded cursor-pointer transition-colors">
            <div className="text-xs text-muted-light">Hello, Sign in</div>
            <div className="font-bold text-sm">Account & Lists</div>
          </Link>

          {/* Returns & Orders */}
          <div className="hidden lg:flex flex-col hover:bg-amazon-dark-hover px-2 py-1 rounded cursor-pointer transition-colors">
            <div className="text-xs text-muted-light">Returns</div>
            <div className="font-bold text-sm">& Orders</div>
          </div>

          {/* Cart */}
          <Link to="/cart" className="flex items-center gap-1 hover:bg-amazon-dark-hover px-2 py-1 rounded cursor-pointer transition-colors">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-nav-accent text-nav-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </div>
            <span className="hidden sm:block font-bold">Cart</span>
          </Link>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Secondary Header */}
      <div className="bg-amazon-dark border-t border-amazon-dark-hover">
        <div className="amazon-container">
          <div className="flex items-center h-10 gap-6 text-sm">
            <Link to="/" className="hover:text-nav-accent transition-colors">
              All
            </Link>
            <Link to="/products" className="hover:text-nav-accent transition-colors line-clamp-1">
              Today's Deals
            </Link>
            <Link to="/products" className="hover:text-nav-accent transition-colors line-clamp-1">
              Customer Service
            </Link>
            <Link to="/products" className="hover:text-nav-accent transition-colors line-clamp-1">
              Registry
            </Link>
            <Link to="/products" className="hover:text-nav-accent transition-colors line-clamp-1">
              Gift Cards
            </Link>
            <Link to="/products" className="hover:text-nav-accent transition-colors line-clamp-1">
              Sell
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        links={sidebarLinks}
      />
    </header>
  );
};

export default Header;