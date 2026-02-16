import React, { useState } from 'react';
import { GeneratedPlan, DayPlan } from '../types';
import { Icons } from './Icons';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface PlanDisplayProps {
  plan: GeneratedPlan;
  reset: () => void;
}

export const PlanDisplay: React.FC<PlanDisplayProps> = ({ plan, reset }) => {
  const [activeTab, setActiveTab] = useState<'daily' | 'shopping' | 'analysis'>('daily');
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const currentDay = plan.days.find(d => d.day === selectedDay) || plan.days[0] || {
    day: 1,
    dayName: 'Day 1',
    meals: [],
    dailyTotals: { protein: 0, carbs: 0, fats: 0, calories: 0 }
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(22);
    doc.setTextColor(5, 150, 105); // Primary color
    doc.text("NutriGenius 7-Day Meal Plan", 14, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.text(`Target Calories: ${plan.targetCalories} kcal | TDEE: ${plan.tdee} kcal`, 14, 30);
    
    // Summary
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text("Why this plan works:", 14, 40);
    doc.setFontSize(10);
    const splitSummary = doc.splitTextToSize(plan.summary, 180);
    doc.text(splitSummary, 14, 48);
    
    let yPos = 48 + (splitSummary.length * 5) + 10;

    // Days Table
    plan.days.forEach((day) => {
      // Check if we need a new page
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(14);
      doc.setTextColor(5, 150, 105);
      doc.text(`Day ${day.day}: ${day.dayName}`, 14, yPos);
      yPos += 8;

      const tableBody = day.meals.map(m => [
        m.type, 
        m.name, 
        m.portion, 
        `${m.macros?.calories || 0} kcal`
      ]);

      autoTable(doc, {
        startY: yPos,
        head: [['Meal', 'Dish', 'Portion', 'Cals']],
        body: tableBody,
        theme: 'striped',
        headStyles: { fillColor: [5, 150, 105] },
        styles: { fontSize: 9 },
      });
      
      // @ts-ignore
      yPos = doc.lastAutoTable.finalY + 10;
    });

    // Shopping List Page
    doc.addPage();
    doc.setFontSize(16);
    doc.setTextColor(5, 150, 105);
    doc.text("Shopping List", 14, 20);
    
    let shopY = 30;
    plan.shoppingList.forEach(cat => {
      if (shopY > 260) {
        doc.addPage();
        shopY = 20;
      }
      doc.setFontSize(12);
      doc.setTextColor(0,0,0);
      doc.setFont("helvetica", "bold");
      doc.text(cat.category, 14, shopY);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      
      const items = cat.items.join(", ");
      const splitItems = doc.splitTextToSize(items, 180);
      doc.text(splitItems, 14, shopY + 6);
      
      shopY += 6 + (splitItems.length * 5) + 5;
    });

    doc.save("NutriGenius_Plan.pdf");
  };

  const MacroChart = ({ data }: { data: any }) => {
    const chartData = [
      { name: 'Protein', value: data.protein || 0, color: '#3b82f6' },
      { name: 'Carbs', value: data.carbs || 0, color: '#10b981' },
      { name: 'Fats', value: data.fats || 0, color: '#f59e0b' },
    ];
    
    return (
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <RechartsTooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden animate-fade-in-up">
      {/* Header */}
      <div className="bg-primary-700 text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Your Personalized Plan</h1>
          <p className="text-primary-100 mt-1">Target: {plan.targetCalories} kcal/day • TDEE: {plan.tdee} kcal</p>
        </div>
        <div className="flex gap-3">
           <button 
            onClick={reset}
            className="bg-primary-800 hover:bg-primary-900 px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
          >
            <Icons.User size={16} /> New Profile
          </button>
          <button 
            onClick={exportPDF}
            className="bg-white text-primary-700 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold transition flex items-center gap-2"
          >
            <Icons.Download size={16} /> Export PDF
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-200">
        <button 
          onClick={() => setActiveTab('daily')}
          className={`flex-1 py-4 text-center font-medium flex items-center justify-center gap-2 transition ${activeTab === 'daily' ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          <Icons.Calendar size={18} /> Daily Plan
        </button>
        <button 
          onClick={() => setActiveTab('shopping')}
          className={`flex-1 py-4 text-center font-medium flex items-center justify-center gap-2 transition ${activeTab === 'shopping' ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          <Icons.ShoppingCart size={18} /> Shopping List
        </button>
        <button 
          onClick={() => setActiveTab('analysis')}
          className={`flex-1 py-4 text-center font-medium flex items-center justify-center gap-2 transition ${activeTab === 'analysis' ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' : 'text-gray-500 hover:bg-gray-50'}`}
        >
          <Icons.PieChart size={18} /> Analysis
        </button>
      </div>

      <div className="p-6 bg-gray-50 min-h-[500px]">
        {/* Daily Plan View */}
        {activeTab === 'daily' && (
          <div className="flex flex-col md:flex-row gap-6">
            {/* Day Selector */}
            <div className="md:w-64 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
              {plan.days.map((d) => (
                <button
                  key={d.day}
                  onClick={() => setSelectedDay(d.day)}
                  className={`flex-shrink-0 px-4 py-3 rounded-lg text-left transition flex justify-between items-center ${selectedDay === d.day ? 'bg-primary-600 text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-white/80 border border-gray-200'}`}
                >
                  <span className="font-semibold">Day {d.day}</span>
                  <span className={`text-xs ${selectedDay === d.day ? 'text-primary-200' : 'text-gray-400'}`}>
                    {d.dayName.substring(0, 3)}
                  </span>
                </button>
              ))}
            </div>

            {/* Meals Display */}
            <div className="flex-1 space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                 <h3 className="font-bold text-lg text-gray-800">{currentDay.dayName} Overview</h3>
                 <div className="text-sm text-gray-500 space-x-3">
                   <span className="text-blue-600 font-medium">P: {currentDay.dailyTotals?.protein || 0}g</span>
                   <span className="text-emerald-600 font-medium">C: {currentDay.dailyTotals?.carbs || 0}g</span>
                   <span className="text-amber-600 font-medium">F: {currentDay.dailyTotals?.fats || 0}g</span>
                   <span className="text-gray-800 font-bold">{currentDay.dailyTotals?.calories || 0} kcal</span>
                 </div>
              </div>

              {currentDay.meals.map((meal, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-2">
                    <span className="px-2 py-1 bg-primary-50 text-primary-700 text-xs font-bold uppercase rounded tracking-wider">
                      {meal.type}
                    </span>
                    <span className="text-sm font-medium text-gray-500">{meal.macros?.calories || 0} kcal</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">{meal.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{meal.description}</p>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm text-gray-500 bg-gray-50 p-3 rounded-md">
                    <span className="font-semibold text-gray-700">Portion: {meal.portion}</span>
                    <div className="hidden sm:block w-px h-4 bg-gray-300"></div>
                    <div className="flex gap-2">
                      <span>P: {meal.macros?.protein || 0}g</span>
                      <span>C: {meal.macros?.carbs || 0}g</span>
                      <span>F: {meal.macros?.fats || 0}g</span>
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Ingredients</p>
                    <div className="flex flex-wrap gap-1">
                      {meal.ingredients.map((ing, i) => (
                        <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shopping List View */}
        {activeTab === 'shopping' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plan.shoppingList.map((category, idx) => (
              <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                <h3 className="font-bold text-lg text-primary-700 mb-3 border-b border-gray-100 pb-2">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                      <div className="mt-1 w-4 h-4 rounded border border-gray-300 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* Analysis View */}
        {activeTab === 'analysis' && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Icons.Activity className="text-primary-600" /> Why this plan works for you
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {plan.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col items-center">
                <h4 className="font-bold text-gray-700 mb-4">Average Macro Distribution</h4>
                <MacroChart data={{
                  // Calculate averages from the plan
                  protein: Math.round(plan.days.reduce((acc, d) => acc + (d.dailyTotals?.protein || 0), 0) / (plan.days.length || 1)),
                  carbs: Math.round(plan.days.reduce((acc, d) => acc + (d.dailyTotals?.carbs || 0), 0) / (plan.days.length || 1)),
                  fats: Math.round(plan.days.reduce((acc, d) => acc + (d.dailyTotals?.fats || 0), 0) / (plan.days.length || 1)),
                }} />
                <div className="flex gap-6 mt-4 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div> Protein
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div> Carbs
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div> Fats
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-700 mb-4">Daily Calorie Consistency</h4>
                 <div className="space-y-3">
                   {plan.days.map((day) => (
                     <div key={day.day} className="flex items-center gap-3">
                        <span className="w-16 text-sm font-medium text-gray-500">Day {day.day}</span>
                        <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary-500 rounded-full" 
                            style={{ width: `${Math.min(100, ((day.dailyTotals?.calories || 0) / (plan.targetCalories * 1.2)) * 100)}%` }}
                          ></div>
                        </div>
                        <span className="w-16 text-right text-sm font-bold text-gray-700">{day.dailyTotals?.calories || 0}</span>
                     </div>
                   ))}
                 </div>
                 <div className="mt-6 pt-4 border-t border-gray-100 text-sm text-gray-500 text-center">
                    Target Goal: <span className="font-bold text-gray-800">{plan.targetCalories} kcal</span>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};