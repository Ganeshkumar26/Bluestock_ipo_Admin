import React, { useState, useEffect } from 'react';
import { X, Upload, Trash2 } from 'lucide-react';
import { IPO } from '../../types';

interface IPOFormProps {
  ipo?: IPO | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (ipo: Omit<IPO, 'id'>) => void;
}

const IPOForm: React.FC<IPOFormProps> = ({ ipo, isOpen, onClose, onSubmit }) => {
  const [activeTab, setActiveTab] = useState('ipo-information');
  const [formData, setFormData] = useState({
    companyName: '',
    symbol: '',
    priceBand: '',
    lotSize: '',
    price: '',
    openDate: '',
    closeDate: '',
    listingDate: '',
    issueSize: '',
    issueType: 'Book Built',
    rhpLink: '',
    drhpLink: '',
    status: 'upcoming' as const,
    totalAmount: '',
    category: 'mainboard' as const,
    gainLoss: '',
    listingPrice: '',
    listingGain: '',
    cmp: '',
    currentReturn: '',
    companyLogo: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (ipo) {
      setFormData({
        companyName: ipo.companyName,
        symbol: ipo.symbol,
        priceBand: ipo.priceBand || '',
        lotSize: ipo.lotSize.toString(),
        price: ipo.price.toString(),
        openDate: ipo.openDate,
        closeDate: ipo.closeDate,
        listingDate: ipo.listingDate,
        issueSize: ipo.issueSize || '',
        issueType: ipo.issueType || 'Book Built',
        rhpLink: ipo.rhpLink,
        drhpLink: ipo.drhpLink || '',
        status: ipo.status,
        totalAmount: ipo.totalAmount.toString(),
        category: ipo.category,
        gainLoss: ipo.gainLoss?.toString() || '',
        listingPrice: ipo.listingPrice?.toString() || '',
        listingGain: ipo.listingGain?.toString() || '',
        cmp: ipo.cmp?.toString() || '',
        currentReturn: ipo.currentReturn?.toString() || '',
        companyLogo: ipo.companyLogo || ''
      });
    } else {
      setFormData({
        companyName: '',
        symbol: '',
        priceBand: '',
        lotSize: '',
        price: '',
        openDate: '',
        closeDate: '',
        listingDate: '',
        issueSize: '',
        issueType: 'Book Built',
        rhpLink: '',
        drhpLink: '',
        status: 'upcoming',
        totalAmount: '',
        category: 'mainboard',
        gainLoss: '',
        listingPrice: '',
        listingGain: '',
        cmp: '',
        currentReturn: '',
        companyLogo: ''
      });
    }
    setErrors({});
    setActiveTab('ipo-information');
  }, [ipo, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.priceBand.trim()) {
      newErrors.priceBand = 'Price band is required';
    }

    if (!formData.openDate) {
      newErrors.openDate = 'Open date is required';
    }

    if (!formData.closeDate) {
      newErrors.closeDate = 'Close date is required';
    }

    if (!formData.issueSize.trim()) {
      newErrors.issueSize = 'Issue size is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const ipoData: Omit<IPO, 'id'> = {
        companyName: formData.companyName.trim(),
        symbol: formData.symbol.trim().toUpperCase(),
        priceBand: formData.priceBand.trim(),
        lotSize: parseInt(formData.lotSize) || 100,
        price: parseFloat(formData.price) || 0,
        openDate: formData.openDate,
        closeDate: formData.closeDate,
        listingDate: formData.listingDate,
        issueSize: formData.issueSize.trim(),
        issueType: formData.issueType,
        rhpLink: formData.rhpLink.trim(),
        drhpLink: formData.drhpLink.trim(),
        status: formData.status,
        totalAmount: parseFloat(formData.totalAmount) || 0,
        category: formData.category,
        gainLoss: formData.gainLoss ? parseFloat(formData.gainLoss) : undefined,
        listingPrice: formData.listingPrice ? parseFloat(formData.listingPrice) : undefined,
        listingGain: formData.listingGain ? parseFloat(formData.listingGain) : undefined,
        cmp: formData.cmp ? parseFloat(formData.cmp) : undefined,
        currentReturn: formData.currentReturn ? parseFloat(formData.currentReturn) : undefined,
        companyLogo: formData.companyLogo
      };

      onSubmit(ipoData);
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-start sm:items-center justify-center z-50 p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto my-4 sm:my-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-6 border-b border-gray-200 gap-4">
          <div>
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
              Upcoming IPO Information
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">Manage your IPO Details</p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-4 sm:px-6 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Registering...' : 'Register'}
            </button>
            <button
              onClick={onClose}
              className="px-4 sm:px-6 py-2 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Left Sidebar */}
          <div className="w-full lg:w-80 bg-gray-50 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-gray-200">
            <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2 overflow-x-auto lg:overflow-x-visible">
              <button
                onClick={() => setActiveTab('ipo-information')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  activeTab === 'ipo-information'
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-100'
                } whitespace-nowrap lg:whitespace-normal`}
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
                  ℹ
                </div>
                <span className="text-xs sm:text-sm">IPO Information</span>
              </button>
              <button
                onClick={() => setActiveTab('ipo-info')}
                className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                  activeTab === 'ipo-info'
                    ? 'bg-blue-100 text-blue-700 border border-blue-200'
                    : 'text-gray-700 hover:bg-gray-100'
                } whitespace-nowrap lg:whitespace-normal`}
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gray-400 text-white text-xs flex items-center justify-center mr-2 sm:mr-3 flex-shrink-0">
                  📄
                </div>
                <span className="text-xs sm:text-sm">IPO Info</span>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-4 sm:p-6">
            {activeTab === 'ipo-information' && (
              <div>
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">IPO Information</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Enter IPO Details</p>
                </div>

                {/* Company Logo Section */}
                <div className="mb-6 sm:mb-8">
                  <h4 className="text-xs sm:text-sm font-medium text-gray-900 mb-4">Company Logo</h4>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm sm:text-lg">NSE</span>
                    </div>
                    <div className="flex-1">
                      <div className="text-xs sm:text-sm font-medium text-gray-900">NSE India</div>
                      <div className="text-xs text-gray-500">Tech Lead</div>
                      <div className="text-xs text-gray-500">Pune</div>
                    </div>
                    <div className="flex space-x-2 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-lg hover:bg-blue-700">
                        Upload Logo
                      </button>
                      <button className="flex-1 sm:flex-none px-3 sm:px-4 py-2 border border-gray-300 text-gray-700 text-xs sm:text-sm rounded-lg hover:bg-gray-50">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>

                <form className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm ${
                          errors.companyName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Vodafone Idea"
                      />
                      {errors.companyName && (
                        <p className="mt-1 text-sm text-red-600">{errors.companyName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                        Price Band
                      </label>
                      <input
                        type="text"
                        name="priceBand"
                        value={formData.priceBand}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm ${
                          errors.priceBand ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Not Issued"
                      />
                      {errors.priceBand && (
                        <p className="mt-1 text-sm text-red-600">{errors.priceBand}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Open
                      </label>
                      <input
                        type="date"
                        name="openDate"
                        value={formData.openDate}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.openDate ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Not Issued"
                      />
                      {errors.openDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.openDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Close
                      </label>
                      <input
                        type="date"
                        name="closeDate"
                        value={formData.closeDate}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.closeDate ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Not Issued"
                      />
                      {errors.closeDate && (
                        <p className="mt-1 text-sm text-red-600">{errors.closeDate}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Issue Size
                      </label>
                      <input
                        type="text"
                        name="issueSize"
                        value={formData.issueSize}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                          errors.issueSize ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="2300 Cr."
                      />
                      {errors.issueSize && (
                        <p className="mt-1 text-sm text-red-600">{errors.issueSize}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Issue Type
                      </label>
                      <select
                        name="issueType"
                        value={formData.issueType}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Book Built">Book Built</option>
                        <option value="Fixed Price">Fixed Price</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        LISTING DATE
                      </label>
                      <input
                        type="date"
                        name="listingDate"
                        value={formData.listingDate}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Not Issued"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                      </label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="upcoming">Upcoming</option>
                        <option value="ongoing">Ongoing</option>
                        <option value="listed">Listed</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>

                  {/* New Listed IPO Details Section */}
                  <div className="mt-6 sm:mt-8">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
                      NEW LISTED IPO DETAILS (WHEN IPO GET LISTED)
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          IPO PRICE
                        </label>
                        <input
                          type="number"
                          name="price"
                          value={formData.price}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="₹ 383"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          LISTING PRICE
                        </label>
                        <input
                          type="number"
                          name="listingPrice"
                          value={formData.listingPrice}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="₹ 435"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          LISTING GAIN
                        </label>
                        <input
                          type="text"
                          name="listingGain"
                          value={formData.listingGain}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="13.58 %"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          LISTING DATE
                        </label>
                        <input
                          type="date"
                          name="listingDate"
                          value={formData.listingDate}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CMP
                        </label>
                        <input
                          type="number"
                          name="cmp"
                          value={formData.cmp}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="₹410"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CURRENT RETURN
                        </label>
                        <input
                          type="text"
                          name="currentReturn"
                          value={formData.currentReturn}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="7.05 %"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          RHP
                        </label>
                        <input
                          type="url"
                          name="rhpLink"
                          value={formData.rhpLink}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter RHP PDF Link"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          DRHP
                        </label>
                        <input
                          type="url"
                          name="drhpLink"
                          value={formData.drhpLink}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter DRHP PDF Link"
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'ipo-info' && (
              <div className="text-center py-8 sm:py-12">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">IPO Info</h3>
                <p className="text-sm text-gray-600">Additional IPO information section</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IPOForm;