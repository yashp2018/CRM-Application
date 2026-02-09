import { useState } from 'react';
import { Upload, FileSpreadsheet, Eye, CheckCircle } from 'lucide-react';

export function ExcelUpload() {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [sheetType, setSheetType] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  // Mock Excel data for preview
  const mockData = [
    { id: 1, name: 'John Doe', phone: '+91 9876543210', city: 'Mumbai', carModel: 'Honda City', address: '123 Main St' },
    { id: 2, name: 'Jane Smith', phone: '+91 9876543211', city: 'Delhi', carModel: 'Maruti Swift', address: '456 Park Ave' },
    { id: 3, name: 'Mike Johnson', phone: '+91 9876543212', city: 'Bangalore', carModel: 'Hyundai i20', address: '789 Lake Rd' },
    { id: 4, name: 'Sarah Williams', phone: '+91 9876543213', city: 'Chennai', carModel: 'Toyota Corolla', address: '321 Beach St' },
    { id: 5, name: 'Tom Brown', phone: '+91 9876543214', city: 'Pune', carModel: 'Ford EcoSport', address: '654 Hill View' },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (uploadedFile && sheetType) {
      setShowPreview(true);
    } else {
      alert('Please select a file and sheet type');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Excel Upload</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Upload and manage Excel sheets for call tasks
        </p>
      </div>

      {!showPreview ? (
        <>
          {/* Upload Area */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                dragActive
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                  : 'border-gray-300 dark:border-gray-600'
              }`}
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <p className="text-lg font-medium text-gray-900 dark:text-white mb-1">
                    {uploadedFile ? uploadedFile.name : 'Drop your Excel file here'}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    or click to browse files
                  </p>
                </div>
                <input
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer transition-colors"
                >
                  Browse Files
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Supported formats: .xlsx, .xls, .csv
                </p>
              </div>
            </div>
          </div>

          {/* Sheet Configuration */}
          {uploadedFile && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Sheet Configuration
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Sheet Type
                  </label>
                  <select
                    value={sheetType}
                    onChange={(e) => setSheetType(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Choose sheet type...</option>
                    <option value="car-leads">Car Leads</option>
                    <option value="insurance">Insurance Leads</option>
                    <option value="survey">Survey Calls</option>
                    <option value="follow-up">Follow-up Calls</option>
                    <option value="general">General Leads</option>
                  </select>
                </div>

                <div className="flex items-center gap-3 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                  <FileSpreadsheet className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 dark:text-white">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {(uploadedFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>

                <button
                  onClick={handleUpload}
                  disabled={!sheetType}
                  className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Upload & Preview
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Preview Section */
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Data Preview
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {mockData.length} records found
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPreview(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors">
                  Confirm Upload
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      ID
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Phone
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      City
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Car Model
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                      Address
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockData.map((row) => (
                    <tr
                      key={row.id}
                      className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/30"
                    >
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.id}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.name}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.phone}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.city}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.carModel}</td>
                      <td className="py-3 px-4 text-gray-900 dark:text-white">{row.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Column Mapping Info */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
            <div className="flex gap-3">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900 dark:text-blue-300 mb-1">
                  Column Mapping Detected
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  The system has automatically detected the data columns. You can proceed to assign
                  this data to staff members.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Uploads */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recent Uploads
        </h3>
        <div className="space-y-3">
          {[
            { name: 'car_leads_mumbai.xlsx', date: '2026-02-08', records: 150, type: 'Car Leads' },
            { name: 'insurance_leads.xlsx', date: '2026-02-07', records: 230, type: 'Insurance' },
            { name: 'follow_up_calls.xlsx', date: '2026-02-06', records: 85, type: 'Follow-up' },
          ].map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/30 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{file.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {file.records} records • {file.type}
                  </p>
                </div>
              </div>
              <span className="text-sm text-gray-500 dark:text-gray-400">{file.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
