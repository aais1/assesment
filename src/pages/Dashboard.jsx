import React from 'react';
import DataTable from '../components/DataTable';

const Dashboard = () => {
  return (
    <div className="px-4 py-6 sm:px-0">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Product Inventory</h1>
        <p className="mt-1 text-sm text-gray-500">
          A list of store products using a very simple sorting and filtering approach.
        </p>
      </div>
      
      {/* Table Component */}
      <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
        <DataTable />
      </div>
    </div>
  );
};

export default Dashboard;
