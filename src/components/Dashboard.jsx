import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    MoreVertical,
    ChevronRight,
    ChevronDown,
    Filter,
    BarChart3,
    Calendar,
    Users,
    Target,
    Award,
    ExternalLink,
} from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="ml-64" style={{ backgroundColor: '#E8E4DF', minHeight: '100vh' }}>
            {/* Title Bar */}
            <div className="bg-white px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-normal text-gray-400">New report</h1>
                        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg">
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                            <span className="text-sm text-gray-700">Timeframe</span>
                            <span className="text-sm text-gray-500">Sep 1 - Nov 30, 2023</span>
                            <ChevronDown className="w-4 h-4 text-gray-400" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="p-6 space-y-6">
                {/* Revenue Section */}
                <div className="space-y-4">
                    <h2 className="text-sm font-medium text-gray-700">Revenue</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {/* Main Revenue Card */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-semibold">$528,976</span>
                                        <span className="text-2xl text-gray-300">.82</span>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="px-2 py-0.5 bg-pink-100 text-pink-600 text-xs font-medium rounded">
                                            +7.81%
                                        </span>
                                        <span className="px-2 py-0.5 bg-pink-100 text-pink-600 text-xs font-medium rounded">
                                            $27,235.00
                                        </span>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">
                                        vs prev. $501,841.73 Jun 1 - Aug 31, 2023
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                                <UserStat name="Armin" value="$209,833" percentage="30.63%" />
                                <UserStat name="Mikasa" value="$158,841" percentage="28.05%" />
                                <UserStat name="Eren" value="$117,115" percentage="22.14%" />
                                <UserStat name="Other" value="$43,380" percentage="8.58%" />
                            </div>
                        </div>

                        {/* Top Sales Card */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <p className="text-sm text-gray-500 mb-1">Top sales</p>
                                    <div className="text-3xl font-semibold">72</div>
                                    <div className="flex items-center gap-1 mt-1">
                                        <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center">
                                            <span className="text-white text-xs">M</span>
                                        </div>
                                        <span className="text-sm text-gray-600">Mikasa</span>
                                        <ChevronRight className="w-4 h-4 text-gray-400" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Best Deal Card */}
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <p className="text-sm text-gray-300 mb-1">Best deal</p>
                                <div className="text-3xl font-semibold mb-1">$42,300</div>
                                <p className="text-sm text-gray-300">Poli Inc.</p>
                                <div className="flex items-center gap-1 mt-2">
                                    <div className="w-5 h-5 bg-white rounded flex items-center justify-center">
                                        <span className="text-xs text-gray-900">5</span>
                                    </div>
                                    <span className="text-xs text-gray-300">5</span>
                                </div>
                            </div>
                            <div className="absolute top-4 right-4">
                                <button className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Cards Row */}
                <div className="grid grid-cols-4 gap-4">
                    <StatsCard label="Deals" value="72" badge="228k" />
                    <StatsCard label="Revenue" value="$42,300" />
                    <StatsCard label="Value" percentage="+7.9%" trend="up" />
                    <StatsCard label="Win rate" percentage="+1.2%" trend="up" />
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                                <MoreVertical className="w-4 h-4" />
                            </button>
                            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                                Filters
                                <Filter className="w-4 h-4" />
                            </button>
                            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                                <BarChart3 className="w-4 h-4" />
                            </button>
                            <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                                Filters
                                <Filter className="w-4 h-4" />
                            </button>
                        </div>
                        <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
                            Details
                        </button>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100">
                                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Sales
                                    </th>
                                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Revenue
                                    </th>
                                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Leads
                                    </th>
                                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        KPI
                                    </th>
                                    <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        W/L
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                <TableRow
                                    name="Armin A."
                                    avatar="AA"
                                    revenue="$209,833"
                                    deals={118}
                                    kpi="0.84"
                                    wl="31%"
                                    badges={['AI', 29]}
                                    avatarColor="bg-gray-500"
                                />
                                <TableRow
                                    name="Mikasa A."
                                    avatar="MA"
                                    revenue="$158,841"
                                    deals={103}
                                    kpi="0.89"
                                    wl="39%"
                                    badges={[
                                        { icon: '🔥', label: 'Top sales' },
                                        { icon: '📈', label: 'Sales streak' },
                                        { icon: '👑', label: 'Top review' },
                                    ]}
                                    highlight
                                    avatarColor="bg-blue-500"
                                />
                                <TableRow
                                    name="Eren Y."
                                    avatar="EY"
                                    revenue="$117,115"
                                    deals={84}
                                    kpi="0.79"
                                    wl="32%"
                                    badges={['AI', 15]}
                                    avatarColor="bg-gray-600"
                                />
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Platform Stats & Chart */}
                <div className="grid grid-cols-2 gap-6">
                    {/* Work with platforms */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <h3 className="text-sm font-medium text-gray-700 mb-4">Work with platforms</h3>
                        <div className="space-y-3">
                            <PlatformRow
                                name="Dribbble"
                                icon="🏀"
                                percentage="23%"
                                value="$166,941"
                                color="bg-pink-500"
                            />
                            <PlatformRow
                                name="Instagram"
                                icon="📷"
                                percentage="14.1%"
                                value="$77,188"
                                color="bg-pink-400"
                            />
                            <PlatformRow
                                name="Google"
                                icon="G"
                                percentage="5.4%"
                                value="$28,603"
                                color="bg-gray-200"
                            />
                            <div className="pt-3 border-t border-gray-100 space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">28.1%</span>
                                    <span className="text-gray-400">$14,871</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-600">5.4%</span>
                                    <span className="text-gray-400">$28,603</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-4 h-4 bg-gray-900 rounded flex items-center justify-center text-white text-xs">
                                        📄
                                    </span>
                                    <span className="text-sm text-gray-700">Other</span>
                                    <span className="ml-auto text-sm text-gray-600">7.1%</span>
                                    <span className="text-sm text-gray-400">$11,188</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sales Dynamic Chart */}
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-sm font-medium text-gray-700">Sales dynamic</h3>
                            <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                <ExternalLink className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                        <div className="mb-4">
                            <div className="flex items-baseline gap-2">
                                <span className="text-3xl font-semibold">45.3%</span>
                                <span className="text-2xl text-gray-300">$71,048</span>
                            </div>
                        </div>
                        {/* Simple Chart Visualization */}
                        <div className="h-32 flex items-end gap-1 mb-4">
                            {[...Array(30)].map((_, i) => (
                                <div
                                    key={i}
                                    className="flex-1 bg-gradient-to-t from-pink-100 to-pink-50 rounded-t"
                                    style={{
                                        height: `${Math.random() * 100}%`,
                                        opacity: 0.6,
                                    }}
                                ></div>
                            ))}
                        </div>
                        <div className="pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-gray-600 flex items-center justify-center">
                                        <span className="text-white text-xs">E</span>
                                    </div>
                                    <span className="text-sm text-gray-700">Eren Y.</span>
                                </div>
                                <span className="text-sm font-medium">$117,115</span>
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded">22</span>
                                <span className="text-sm text-gray-500">84</span>
                                <span className="text-sm text-gray-500">0.79</span>
                                <span className="text-sm text-gray-500">32%</span>
                                <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded flex items-center gap-1">
                                    <Award className="w-3 h-3" />
                                    15
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Revenue Platform Card */}
                <div className="bg-gradient-to-br from-pink-600 to-pink-700 rounded-xl p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm text-pink-100 mb-1">Platform value</p>
                            <p className="text-lg font-medium">Dribbble</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-pink-100">Revenue</span>
                            <span className="text-2xl font-semibold">$18,552</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-pink-100">Leads</span>
                            <span className="text-lg">373</span>
                            <span className="text-sm text-pink-200">$17,218</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-pink-100">Vendors</span>
                            <span className="text-lg">16%</span>
                            <span className="text-sm text-pink-200">$17,218</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const UserStat = ({ name, value, percentage }) => (
    <div className="flex-1">
        <div className="flex items-center gap-1 mb-1">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-xs text-gray-600">{name}</span>
        </div>
        <div className="text-sm font-semibold">{value}</div>
        <div className="text-xs text-gray-500">{percentage}</div>
    </div>
);

const StatsCard = ({ label, value, badge, percentage, trend }) => (
    <div className="bg-white rounded-xl p-4 border border-gray-200">
        <div className="flex items-start justify-between mb-2">
            <p className="text-sm text-gray-500">{label}</p>
            {badge && (
                <span className="px-2 py-0.5 bg-pink-100 text-pink-600 text-xs font-medium rounded">
                    {badge}
                </span>
            )}
        </div>
        {value && <div className="text-2xl font-semibold">{value}</div>}
        {percentage && (
            <div className="flex items-center gap-1">
                {trend === 'up' ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                ) : (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                )}
                <span className="text-lg font-semibold">{percentage}</span>
            </div>
        )}
    </div>
);

const TableRow = ({ name, avatar, revenue, deals, kpi, wl, badges, highlight, avatarColor }) => (
    <tr className={`hover:bg-gray-50 transition-colors ${highlight ? 'bg-pink-50/30' : ''}`}>
        <td className="px-6 py-4">
            <div className="flex items-center gap-3">
                <div
                    className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center text-white text-xs font-medium`}
                >
                    {avatar}
                </div>
                <span className="text-sm font-medium text-gray-900">{name}</span>
            </div>
        </td>
        <td className="px-6 py-4">
            <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-gray-900 text-white text-xs font-medium rounded">
                    {deals}
                </span>
                <span className="text-sm font-medium text-gray-900">{revenue}</span>
            </div>
        </td>
        <td className="px-6 py-4">
            <span className="text-sm text-gray-600">{deals}</span>
        </td>
        <td className="px-6 py-4">
            <span className="text-sm text-gray-600">{kpi}</span>
        </td>
        <td className="px-6 py-4">
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{wl}</span>
                {badges && Array.isArray(badges) && badges.length > 0 && (
                    <div className="flex items-center gap-1">
                        {typeof badges[0] === 'object' ? (
                            badges.map((badge, i) => (
                                <span
                                    key={i}
                                    className="px-2 py-0.5 bg-pink-100 text-pink-600 text-xs rounded flex items-center gap-1"
                                >
                                    {badge.icon} {badge.label}
                                </span>
                            ))
                        ) : (
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded flex items-center gap-1">
                                <Award className="w-3 h-3" />
                                {badges[1]}
                            </span>
                        )}
                        {highlight && (
                            <button className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                                <span className="text-white text-xs">→</span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </td>
    </tr>
);

const PlatformRow = ({ name, icon, percentage, value, color }) => (
    <div className="flex items-center gap-3">
        <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center text-white text-sm`}>
            {icon}
        </div>
        <span className="text-sm text-gray-700 flex-1">{name}</span>
        <span className="text-sm font-medium text-gray-900">{percentage}</span>
        <span className="text-sm text-gray-500">{value}</span>
    </div>
);

export default Dashboard;
