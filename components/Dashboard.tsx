import React from 'react';
import { NewsItem } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Activity, ShieldAlert, Share2, Database } from 'lucide-react';

interface DashboardProps {
  data: NewsItem[];
}

const COLORS = ['#0ea5e9', '#ef4444']; // Blue (Real), Red (Fake)

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  const totalItems = data.length;
  const processedItems = data.filter(i => i.processed).length;
  const fakeItems = data.filter(i => i.isFake).length;
  const realItems = totalItems - fakeItems;
  
  const pieData = [
    { name: 'Real', value: realItems },
    { name: 'Fake', value: fakeItems },
  ];

  // Calculate average propagation
  const avgPropagation = totalItems > 0 
    ? Math.round(data.reduce((acc, curr) => acc + curr.propagationNodes, 0) / totalItems) 
    : 0;

  // Chart data for Credibility vs Type
  const chartData = data.slice(0, 10).map(item => ({
    name: item.source.substring(0, 10),
    credibility: Math.round(item.credibilityScore * 100),
    propagation: item.propagationNodes,
  }));

  const StatCard = ({ icon: Icon, title, value, sub, color }: any) => (
    <div className="bg-white dark:bg-dark-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 transition-transform hover:-translate-y-1">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">{value}</h3>
          <p className={`text-sm mt-1 ${color}`}>{sub}</p>
        </div>
        <div className="p-3 bg-gray-100 dark:bg-dark-900 rounded-lg text-gray-700 dark:text-gray-300">
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Database} 
          title="Dataset Size" 
          value={totalItems} 
          sub={`${processedItems} Analyzed`} 
          color="text-brand-500" 
        />
        <StatCard 
          icon={ShieldAlert} 
          title="Fake News Detected" 
          value={fakeItems} 
          sub={`${((fakeItems / totalItems) * 100).toFixed(1)}% of total`} 
          color="text-red-500" 
        />
        <StatCard 
          icon={Share2} 
          title="Avg. Propagation" 
          value={avgPropagation} 
          sub="Nodes per article" 
          color="text-purple-500" 
        />
        <StatCard 
          icon={Activity} 
          title="System Accuracy" 
          value="94.2%" 
          sub="GNN Validation Set" 
          color="text-green-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graph 1 */}
        <div className="bg-white dark:bg-dark-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Distribution: Real vs Fake</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2 */}
        <div className="bg-white dark:bg-dark-800 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Source Credibility & Propagation</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip 
                    cursor={{fill: 'rgba(255,255,255,0.1)'}}
                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="credibility" name="Credibility Score" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="propagation" name="Graph Nodes" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;