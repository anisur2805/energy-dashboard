import React, { useState, useEffect } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar, Legend 
} from 'recharts';

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [limit, setLimit] = useState(10);

  // Data fetch korar function
  const fetchData = (dataLimit) => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/posts?_limit=${dataLimit}`)
      .then((response) => response.json())
      .then((json) => {
        const formattedData = json.map(item => ({
          name: `Day ${item.id}`,
          usage: item.title.length + Math.floor(Math.random() * 20), // Mock usage data
          efficiency: Math.floor(Math.random() * 40) + 60 // Mock efficiency 60-100%
        }));
        setData(formattedData);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData(limit);
  }, [limit]);

  // Styles based on Dark Mode
  const themeStyles = {
    container: {
      backgroundColor: darkMode ? '#121212' : '#f0f2f5',
      color: darkMode ? '#e0e0e0' : '#333',
      minHeight: '100vh',
      padding: '40px 20px',
      transition: 'all 0.3s ease',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
    },
    card: {
      backgroundColor: darkMode ? '#1e1e1e' : '#ffffff',
      padding: '25px',
      borderRadius: '12px',
      boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      width: '100%',
      maxWidth: '550px'
    },
    controls: {
      display: 'flex',
      gap: '15px',
      marginBottom: '30px',
      alignItems: 'center'
    },
    select: {
      padding: '8px 15px',
      borderRadius: '6px',
      border: '1px solid #ccc',
      backgroundColor: darkMode ? '#333' : '#fff',
      color: darkMode ? '#fff' : '#000'
    },
    button: {
      padding: '8px 20px',
      borderRadius: '6px',
      cursor: 'pointer',
      border: 'none',
      backgroundColor: darkMode ? '#bb86fc' : '#6200ee',
      color: '#fff',
      fontWeight: 'bold'
    }
  };

  return (
    <div style={themeStyles.container}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Energy Insights Pro</h1>
          <button style={themeStyles.button} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </header>

        <div style={themeStyles.controls}>
          <label>View Range: </label>
          <select 
            style={themeStyles.select} 
            value={limit} 
            onChange={(e) => setLimit(e.target.value)}
          >
            <option value="5">Last 5 Days</option>
            <option value="10">Last 10 Days</option>
            <option value="20">Last 20 Days</option>
          </select>
          {loading && <span>Updating data...</span>}
        </div>
        
        <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap' }}>
          {/* Energy Usage Line Chart */}
          <div style={themeStyles.card}>
            <h3 style={{ marginBottom: '20px' }}>Energy Consumption (kWh)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#ccc'} />
                <XAxis dataKey="name" stroke={darkMode ? '#999' : '#666'} />
                <YAxis stroke={darkMode ? '#999' : '#666'} />
                <Tooltip 
                  contentStyle={{ backgroundColor: darkMode ? '#333' : '#fff', border: 'none' }}
                  itemStyle={{ color: darkMode ? '#bb86fc' : '#6200ee' }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="usage" 
                  stroke="#bb86fc" 
                  strokeWidth={3} 
                  dot={{ r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Efficiency Bar Chart */}
          <div style={themeStyles.card}>
            <h3 style={{ marginBottom: '20px' }}>System Efficiency (%)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#444' : '#ccc'} />
                <XAxis dataKey="name" stroke={darkMode ? '#999' : '#666'} />
                <YAxis stroke={darkMode ? '#999' : '#666'} />
                <Tooltip 
                  contentStyle={{ backgroundColor: darkMode ? '#333' : '#fff', border: 'none' }}
                />
                <Legend />
                <Bar dataKey="efficiency" fill="#03dac6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;