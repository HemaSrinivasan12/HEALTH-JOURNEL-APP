import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const foodData = {
  labels: ['Fruits', 'Vegetables', 'Grains', 'Protein', 'Dairy'],
  datasets: [
    {
      label: 'Daily Intake (%)',
      data: [20, 25, 30, 15, 10],
      backgroundColor: [
        'rgba(255, 99, 132, 0.6)',
        'rgba(54, 162, 235, 0.6)',
        'rgba(255, 206, 86, 0.6)',
        'rgba(75, 192, 192, 0.6)',
        'rgba(153, 102, 255, 0.6)'
      ],
      borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)'
      ],
      borderWidth: 1,
    },
  ],
};

const foodInfo = {
  Fruits: {
    examples: 'Apples, Bananas, Berries, Oranges, Mangoes',
    tips: 'Aim for a variety of colors. Fruits are rich in vitamins, minerals, and fiber.'
  },
  Vegetables: {
    examples: 'Broccoli, Spinach, Carrots, Peppers, Kale',
    tips: 'Fill half your plate with vegetables. Include leafy greens and cruciferous veggies.'
  },
  Grains: {
    examples: 'Brown rice, Oats, Quinoa, Whole wheat bread, Barley',
    tips: 'Choose whole grains over refined grains for more fiber and nutrients.'
  },
  Protein: {
    examples: 'Chicken, Fish, Beans, Tofu, Eggs, Lentils',
    tips: 'Include both animal and plant-based proteins. Limit red and processed meats.'
  },
  Dairy: {
    examples: 'Milk, Yogurt, Cheese, Fortified plant milks',
    tips: 'Opt for low-fat or non-dairy alternatives if needed. Good source of calcium and vitamin D.'
  }
};

const Nutrition = () => {
  const [selectedGroup, setSelectedGroup] = useState(null);

  const onPieClick = (event, elements) => {
    if (elements && elements.length > 0) {
      const idx = elements[0].index;
      const group = foodData.labels[idx];
      setSelectedGroup(group);
    }
  };

  return (
    <div className="card-section">
      <h2>Nutrition Overview</h2>
      <p>Click a food group in the chart to see healthy examples and tips!</p>
      <Pie
        data={foodData}
        options={{
          plugins: { legend: { position: 'bottom' } },
          onClick: (event, elements, chart) => onPieClick(event, elements)
        }}
      />
      {selectedGroup && (
        <div style={{marginTop: '1.5em', padding: '1em', border: '1px solid #ccc', borderRadius: '8px', background: '#fafafa'}}>
          <h3>{selectedGroup}</h3>
          <strong>Examples:</strong> {foodInfo[selectedGroup].examples}<br/>
          <strong>Tips:</strong> {foodInfo[selectedGroup].tips}
        </div>
      )}
    </div>
  );
};
export default Nutrition; 