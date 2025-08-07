"use client"
import { 
  TrendingUp, 
  Package, 
  Users, 
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  Plus,
  Edit,
  Trash2,
  Settings,
  Shield,
  Eye,
  EyeOff,
  AlertTriangle
} from "lucide-react";
import { useState } from "react";

export default function DashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [isSelectOpen, setIsSelectOpen] = useState(false);

  const categories = [
    { name: "All Categories", value: "2,350", change: "+180.1%", color: "from-blue-500 to-cyan-600" },
    { name: "Furniture", value: "1,245", change: "+45.2%", color: "from-amber-500 to-orange-600" },
    { name: "Jewelry", value: "567", change: "+23.8%", color: "from-purple-500 to-pink-600" },
    { name: "Art", value: "342", change: "+12.4%", color: "from-emerald-500 to-teal-600" },
    { name: "Books", value: "196", change: "+8.9%", color: "from-red-500 to-rose-600" }
  ];

  const currentCategory = categories.find(cat => cat.name === selectedCategory) || categories[0];

  const ownerStats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      changeType: "positive",
      icon: DollarSign,
      color: "from-green-500 to-emerald-600",
      description: "Monthly earnings"
    },
    {
      title: "Manage Categories",
      value: currentCategory.value,
      change: currentCategory.change,
      changeType: "positive",
      icon: Package,
      color: currentCategory.color,
      hasSelect: true,
      description: "Product categories"
    },
    {
      title: "User Management",
      value: "12,234",
      change: "+19%",
      changeType: "positive",
      icon: Users,
      color: "from-purple-500 to-pink-600",
      description: "Registered users"
    },
    {
      title: "Store Analytics",
      value: "+12.5%",
      change: "+4.3%",
      changeType: "positive",
      icon: TrendingUp,
      color: "from-orange-500 to-red-600",
      description: "Growth metrics"
    }
  ];

  const pendingActions = [
    { id: 1, action: "New product pending approval", time: "2 minutes ago", type: "approval", priority: "high" },
    { id: 2, action: "User reported inappropriate content", time: "1 hour ago", type: "report", priority: "medium" },
    { id: 3, action: "Low inventory alert - Vintage Chairs", time: "3 hours ago", type: "inventory", priority: "high" },
    { id: 4, action: "Payment dispute needs review", time: "5 hours ago", type: "payment", priority: "high" },
    { id: 5, action: "Category update request", time: "1 day ago", type: "category", priority: "low" }
  ];

  const ownerActions = [
    { title: "Add New Product", icon: Plus, color: "from-blue-500 to-purple-600", action: "add-product" },
    { title: "Manage Categories", icon: Settings, color: "from-green-500 to-emerald-600", action: "manage-categories" },
    { title: "User Permissions", icon: Shield, color: "from-red-500 to-pink-600", action: "user-permissions" },
    { title: "Store Settings", icon: Settings, color: "from-orange-500 to-yellow-600", action: "store-settings" }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="space-y-8">
      {/* Owner Welcome Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-12 -mb-12"></div>
        <div className="relative z-10">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-8 h-8 text-yellow-400" />
            <span className="bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium">Owner Access</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Antika Store Management</h1>
          <p className="text-slate-300 text-lg">Complete control over your antique store operations</p>
        </div>
      </div>

      {/* Owner Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ownerStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60 hover:shadow-xl transition-all duration-300 cursor-pointer group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
                  <p className="text-xs text-slate-500 mt-1">{stat.description}</p>
                </div>
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              
              {stat.hasSelect ? (
                <div className="mt-4">
                  <div className="relative">
                    <button
                      onClick={() => setIsSelectOpen(!isSelectOpen)}
                      className="w-full px-4 py-3 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:from-slate-100 hover:to-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 flex items-center justify-between shadow-sm hover:shadow-md"
                    >
                      <span className="flex items-center space-x-2">
                        <div className={`w-3 h-3 bg-gradient-to-br ${currentCategory.color} rounded-full`}></div>
                        <span>{selectedCategory}</span>
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isSelectOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isSelectOpen && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-10 overflow-hidden">
                        {categories.map((category) => (
                          <button
                            key={category.name}
                            onClick={() => {
                              setSelectedCategory(category.name);
                              setIsSelectOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left hover:bg-slate-50 transition-colors duration-150 flex items-center space-x-3 ${
                              selectedCategory === category.name ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                            }`}
                          >
                            <div className={`w-3 h-3 bg-gradient-to-br ${category.color} rounded-full`}></div>
                            <div className="flex-1">
                              <div className="font-medium text-slate-700">{category.name}</div>
                              <div className="text-xs text-slate-500">{category.value} items</div>
                            </div>
                            <div className="flex space-x-1">
                              <Edit className="w-3 h-3 text-slate-400 hover:text-blue-500" />
                              <Trash2 className="w-3 h-3 text-slate-400 hover:text-red-500" />
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center mt-3">
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600 ml-1">
                      {currentCategory.change}
                    </span>
                    <span className="text-sm text-slate-500 ml-1">from last month</span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center">
                    {stat.changeType === "positive" ? (
                      <ArrowUpRight className="w-4 h-4 text-green-500" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`text-sm font-medium ml-1 ${
                      stat.changeType === "positive" ? "text-green-600" : "text-red-600"
                    }`}>
                      {stat.change}
                    </span>
                    <span className="text-sm text-slate-500 ml-1">from last month</span>
                  </div>
                  <Settings className="w-4 h-4 text-slate-400 hover:text-slate-600 cursor-pointer" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Pending Actions */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Pending Actions</h2>
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              <span className="text-sm font-medium text-orange-600">Requires Attention</span>
            </div>
          </div>
          <div className="space-y-4">
            {pendingActions.map((action) => (
              <div key={action.id} className="flex items-center space-x-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                <div className={`w-3 h-3 ${getPriorityColor(action.priority)} rounded-full`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{action.action}</p>
                  <p className="text-xs text-slate-500">{action.time}</p>
                </div>
                <div className="flex space-x-2">
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Owner Control Panel */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/60">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Owner Controls</h2>
          <div className="space-y-3">
            {ownerActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  className={`w-full bg-gradient-to-r ${action.color} text-white py-4 px-4 rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center space-x-3 group`}
                >
                  <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>{action.title}</span>
                </button>
              );
            })}
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-200">
            <h3 className="text-sm font-medium text-slate-600 mb-3">Quick Settings</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Store Visibility</span>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-green-500" />
                  <span className="text-xs text-green-600">Public</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-700">Maintenance Mode</span>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-slate-600">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}