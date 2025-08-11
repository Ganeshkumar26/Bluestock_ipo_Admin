import React from 'react';
import { Edit, Trash2, Eye } from 'lucide-react';
import { IPO } from '../../types';

interface IPOTableProps {
  ipos: IPO[];
  onEdit: (ipo: IPO) => void;
  onDelete: (id: string) => void;
}

const IPOTable: React.FC<IPOTableProps> = ({ ipos, onEdit, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800 border border-blue-200';
      case 'ongoing': return 'bg-green-100 text-green-800 border border-green-200';
      case 'listed': return 'bg-pink-100 text-pink-800 border border-pink-200';
      case 'closed': return 'bg-gray-100 text-gray-800 border border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'upcoming': return 'Comming';
      case 'ongoing': return 'Ongoing';
      case 'listed': return 'New Listed';
      case 'closed': return 'Closed';
      default: return status;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Company
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Price Band
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Open
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Close
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                ISSUE SIZE
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                ISSUE Type
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Listing Date
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Status
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Action
              </th>
              <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs sm:text-sm font-semibold text-gray-900 whitespace-nowrap">
                Delete/View
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {ipos.map((ipo) => (
              <tr key={ipo.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm font-medium text-gray-900">{ipo.companyName}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{ipo.priceBand || `₹ ${ipo.price}`}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{formatDate(ipo.openDate)}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{formatDate(ipo.closeDate)}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{ipo.issueSize || `${ipo.totalAmount / 10000000} Cr.`}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{ipo.issueType || 'Book Built'}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="text-xs sm:text-sm text-gray-900">{formatDate(ipo.listingDate)}</div>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(ipo.status)}`}>
                    {getStatusText(ipo.status)}
                  </span>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <button
                    onClick={() => onEdit(ipo)}
                    className="bg-indigo-600 text-white px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-indigo-700 transition-colors"
                  >
                    Update
                  </button>
                </td>
                <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => onDelete(ipo.id)}
                      className="text-red-600 hover:text-red-800 transition-colors p-1"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      onClick={() => window.open(ipo.rhpLink, '_blank')}
                      className="text-gray-600 hover:text-gray-800 transition-colors p-1"
                      title="View"
                    >
                      <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="bg-white px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
        <div className="flex items-center justify-center space-x-2">
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            &lt;
          </button>
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm bg-indigo-600 text-white rounded-lg">
            1
          </button>
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            2
          </button>
          <span className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-500">...</span>
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            9
          </button>
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
            10
          </button>
          <button className="px-2 sm:px-3 py-1 sm:py-2 text-xs sm:text-sm text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default IPOTable;