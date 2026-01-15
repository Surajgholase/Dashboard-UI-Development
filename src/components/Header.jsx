import React from 'react';
import { Search, Plus, Menu, Download, Upload, Share2 } from 'lucide-react';

const Header = () => {
    const users = [
        { name: 'Armin A.', avatar: '👤', initials: 'AA' },
        { name: 'Eren Y.', avatar: '👤', initials: 'EY' },
        { name: 'Mikasa A.', avatar: '👤', initials: 'MA' },
    ];

    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4 ml-64">
            <div className="flex items-center justify-between">
                {/* Search Bar */}
                <div className="flex-1 max-w-md">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder='Try searching "Insights"'
                            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        />
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4 ml-6">
                    {/* User Avatars */}
                    <div className="flex items-center">
                        <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center border-2 border-white hover:scale-110 transition-transform">
                            <Plus className="w-4 h-4 text-gray-600" />
                        </button>
                        {users.map((user, index) => (
                            <div
                                key={index}
                                className="w-8 h-8 rounded-full flex items-center justify-center -ml-2 border-2 border-white hover:scale-110 transition-transform cursor-pointer"
                                style={{
                                    background:
                                        index === 0
                                            ? '#6B7280'
                                            : index === 1
                                                ? '#3B82F6'
                                                : 'linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)',
                                }}
                                title={user.name}
                            >
                                <span className="text-white text-xs font-medium">{user.initials}</span>
                            </div>
                        ))}
                        <button className="w-8 h-8 bg-black rounded-full flex items-center justify-center -ml-2 border-2 border-white hover:scale-110 transition-transform">
                            <Plus className="w-4 h-4 text-white" />
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                        <ActionButton icon={Menu} />
                        <ActionButton icon={Download} />
                        <ActionButton icon={Share2} />
                    </div>

                    {/* Profile Menu */}
                    <div className="flex items-center gap-2 pl-4 border-l border-gray-200">
                        <div className="w-8 h-8 rounded-full overflow-hidden">
                            <div className="w-full h-full bg-gradient-to-br from-yellow-400 to-orange-500"></div>
                        </div>
                        <button className="w-8 h-8 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                            <Plus className="w-4 h-4 text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

const ActionButton = ({ icon: Icon }) => (
    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
        <Icon className="w-4 h-4 text-gray-600" />
    </button>
);

export default Header;
