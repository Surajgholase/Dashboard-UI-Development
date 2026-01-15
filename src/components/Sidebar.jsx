import React from 'react';
import {
    Home,
    Clock,
    List,
    FileText,
    Users,
    BarChart3,
    Settings,
    Bell,
    ChevronDown,
    Plus,
    ChevronRight,
} from 'lucide-react';

const Sidebar = () => {
    const [expandedItems, setExpandedItems] = React.useState({
        goals: false,
        sales: true,
        reports: true,
        myReports: true,
    });

    const toggleExpand = (item) => {
        setExpandedItems((prev) => ({ ...prev, [item]: !prev[item] }));
    };

    return (
        <aside className="w-64 bg-white h-screen flex flex-col border-r border-gray-200 fixed left-0 top-0">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">C</span>
                </div>
                <span className="font-semibold text-sm">Codename.com</span>
                <ChevronDown className="w-4 h-4 text-gray-400 ml-auto" />
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 overflow-y-auto">
                {/* Top Section */}
                <div className="mb-6">
                    <NavItem icon={Home} label="Starred" />
                    <NavItem icon={Clock} label="Recent" />
                </div>

                {/* Sales List Section */}
                <div className="mb-6">
                    <SectionHeader label="Sales list" />
                    <NavItem icon={FileText} label="Goals" />
                    <NavItem
                        icon={BarChart3}
                        label="Dashboard"
                        active
                        badge={
                            <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center">
                                <BarChart3 className="w-4 h-4 text-white" />
                            </div>
                        }
                    />
                    <div>
                        <div
                            className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer"
                            onClick={() => toggleExpand('sales')}
                        >
                            <span>Codename</span>
                            <ChevronRight
                                className={`w-4 h-4 transition-transform ${expandedItems.sales ? 'rotate-90' : ''
                                    }`}
                            />
                        </div>
                        {expandedItems.sales && (
                            <div className="ml-4 mt-1 space-y-1">
                                <SubNavItem label="Shared with me" />
                                <SubNavItem label="CorpoAge" />
                                <SubNavItem label="Closet2r" badge={2} />
                                <SubNavItem label="Idioma" />
                                <SubNavItem label="Syllables" />
                                <SubNavItem label="x-lab" />
                            </div>
                        )}
                    </div>
                </div>

                {/* Reports Section */}
                <div className="mb-6">
                    <SectionHeader label="Reports" hasAdd />
                    <div>
                        <div
                            className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer"
                            onClick={() => toggleExpand('reports')}
                        >
                            <span>Share with me</span>
                            <ChevronRight
                                className={`w-4 h-4 transition-transform ${expandedItems.reports ? 'rotate-90' : ''
                                    }`}
                            />
                        </div>
                        {expandedItems.reports && (
                            <div className="ml-4 mt-1 space-y-1">
                                <SubNavItem label="Deals by user" />
                                <SubNavItem label="Deal duration" />
                            </div>
                        )}
                    </div>
                    <div>
                        <div
                            className="flex items-center justify-between px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg cursor-pointer"
                            onClick={() => toggleExpand('myReports')}
                        >
                            <span>My reports</span>
                            <ChevronRight
                                className={`w-4 h-4 transition-transform ${expandedItems.myReports ? 'rotate-90' : ''
                                    }`}
                            />
                        </div>
                        {expandedItems.myReports && (
                            <div className="ml-4 mt-1 space-y-1">
                                <SubNavItem label="Emails received" />
                                <SubNavItem label="Deal duration" />
                                <SubNavItem label="New report" isNew />
                                <SubNavItem label="Analytics" badge={7} />
                            </div>
                        )}
                    </div>
                    <NavItem icon={Users} label="Manage folders" isSmall />
                </div>
            </nav>

            {/* Bottom Icons */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Settings className="w-5 h-5 text-gray-600" />
                </button>
            </div>
        </aside>
    );
};

const NavItem = ({ icon: Icon, label, active, badge, isSmall }) => (
    <div
        className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors ${active ? 'bg-gray-50' : 'hover:bg-gray-50'
            }`}
    >
        {badge ? (
            badge
        ) : Icon ? (
            <Icon className={`w-4 h-4 ${active ? 'text-gray-900' : 'text-gray-600'}`} />
        ) : null}
        <span
            className={`${isSmall ? 'text-xs' : 'text-sm'} ${active ? 'text-gray-900 font-medium' : 'text-gray-700'
                }`}
        >
            {label}
        </span>
    </div>
);

const SubNavItem = ({ label, badge, isNew }) => (
    <div className="flex items-center justify-between px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
        <span className={isNew ? 'text-pink-600' : ''}>{label}</span>
        {badge && (
            <span className="w-5 h-5 bg-pink-600 text-white text-xs rounded-full flex items-center justify-center">
                {badge}
            </span>
        )}
    </div>
);

const SectionHeader = ({ label, hasAdd }) => (
    <div className="flex items-center justify-between px-3 py-2 mb-1">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>
        {hasAdd && (
            <button className="p-0.5 hover:bg-gray-100 rounded transition-colors">
                <Plus className="w-3.5 h-3.5 text-gray-400" />
            </button>
        )}
    </div>
);

export default Sidebar;
