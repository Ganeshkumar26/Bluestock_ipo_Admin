import React, { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { IPO } from '../../types';
import IPOTable from './IPOTable';
import IPOForm from './IPOForm';

interface ManageIPOProps {
  ipos: IPO[];
  onAdd: (ipo: Omit<IPO, 'id'>) => void;
  onUpdate: (id: string, updates: Partial<IPO>) => void;
  onDelete: (id: string) => void;
}

const ManageIPO: React.FC<ManageIPOProps> = ({ ipos, onAdd, onUpdate, onDelete }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingIPO, setEditingIPO] = useState<IPO | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const filteredIPOs = ipos.filter(ipo =>
    ipo.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ipo.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingIPO(null);
    setIsFormOpen(true);
  };

  const handleEdit = (ipo: IPO) => {
    setEditingIPO(ipo);
    setIsFormOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this IPO?')) {
      onDelete(id);
      setSuccessMessage('IPO deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleFormSubmit = (ipoData: Omit<IPO, 'id'>) => {
    if (editingIPO) {
      onUpdate(editingIPO.id, ipoData);
      setSuccessMessage('IPO updated successfully!');
    } else {
      onAdd(ipoData);
      setSuccessMessage('IPO added successfully!');
    }
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-0">
            Upcoming IPO | Dashboard
          </h1>
          <button
            onClick={handleAdd}
            className="inline-flex items-center px-4 sm:px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full sm:w-auto justify-center"
          >
            Register IPO
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 text-sm">{successMessage}</p>
        </div>
      )}

      <IPOTable 
        ipos={filteredIPOs}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <IPOForm
        ipo={editingIPO}
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingIPO(null);
        }}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
};

export default ManageIPO;