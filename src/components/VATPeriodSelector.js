import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaEuroSign, 
  FaFileInvoice, 
  FaUpload, 
  FaCheckCircle,
  FaFilePdf,
  FaReceipt,
  FaBuilding,
  FaSpinner
} from 'react-icons/fa';
import './VATPeriodSelector.css';

const requiredDocuments = [
  {
    icon: <FaFileInvoice style={{ fontSize: '1.5rem', color: '#4f46e5' }} />,
    title: 'Sales Invoices',
    description: 'All sales invoices for the period',
    formats: 'PDF, JPG, PNG'
  },
  {
    icon: <FaFilePdf style={{ fontSize: '1.5rem', color: '#059669' }} />,
    title: 'Purchase Invoices',
    description: 'All purchase invoices for the period',
    formats: 'PDF, JPG, PNG'
  },
  {
    icon: <FaBuilding style={{ fontSize: '1.5rem', color: '#7c2d12' }} />,
    title: 'Bank Statements',
    description: 'Bank statements (optional)',
    formats: 'PDF'
  },
  {
    icon: <FaReceipt style={{ fontSize: '1.5rem', color: '#dc2626' }} />,
    title: 'Receipts',
    description: 'Additional receipts (optional)',
    formats: 'PDF, JPG, PNG'
  }
];

const steps = [
  { label: 'Required Docs', icon: <FaFileInvoice /> },
  { label: 'Select Period', icon: <FaEuroSign /> },
  { label: 'Processing', icon: <FaSpinner /> },
  { label: 'VAT Report', icon: <FaCheckCircle /> },
];

const VATPeriodSelector = () => {
  const [step, setStep] = useState(0);
  const [selectedYear, setSelectedYear] = useState('2024');
  const [selectedQuarter, setSelectedQuarter] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);
  const [viewingFile, setViewingFile] = useState(null);
  const navigate = useNavigate();

  const years = ['2023', '2024', '2025'];
  const quarters = [
    { id: 'Q1', label: 'Q1 (Jan-Mar)' },
    { id: 'Q2', label: 'Q2 (Apr-Jun)' },
    { id: 'Q3', label: 'Q3 (Jul-Sep)' },
    { id: 'Q4', label: 'Q4 (Oct-Dec)' }
  ];

  const handleNext = () => {
    if (step === 1 && (!selectedQuarter || uploadedFiles.length === 0)) return;
    if (step === 2) {
      // Start processing
      setIsProcessing(true);
      simulateProcessing();
    }
    setStep(step + 1);
  };
  
  const handleBack = () => setStep(step - 1);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    setUploadedFiles(files);
  };

  const simulateProcessing = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setProcessingProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
      }
    }, 200);
  };

  const handleViewFile = (file) => {
    setViewingFile(file);
  };

  const handleDownloadFile = (file) => {
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const closeViewer = () => {
    setViewingFile(null);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0f172a',
      padding: '10px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        background: '#0f172a',
        borderRadius: '12px',
        padding: '1.5rem',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
      }}>
        
        {/* Step Indicators */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '1.5rem',
          padding: '0.75rem',
          background: '#0f172a',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          {steps.map((stepItem, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onClick={() => setStep(index)}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
            >
              <div style={{
                background: index === step ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: '#fff',
                borderRadius: '50%',
                width: '28px',
                height: '28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                border: index === step ? '2px solid rgba(255, 255, 255, 0.3)' : '1px solid rgba(255, 255, 255, 0.1)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}>
                {index + 1}
              </div>
              <span style={{
                color: index === step ? '#fff' : 'rgba(255, 255, 255, 0.7)',
                fontSize: '0.8rem',
                fontWeight: index === step ? '600' : '400',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                Step {index + 1}
              </span>
              {index < steps.length - 1 && (
                <div style={{
                  width: '16px',
                  height: '2px',
                  background: 'rgba(255, 255, 255, 0.2)',
                  margin: '0 0.5rem'
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div style={{
          background: '#0f172a',
          borderRadius: '12px',
          padding: '1.5rem',
          marginTop: '1rem',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          
          {/* Step 1: Required Documents */}
          {step === 0 && (
            <div style={{ 
              background: '#0f172a', 
              borderRadius: '12px', 
              padding: '1.5rem', 
              marginBottom: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h2 style={{ 
                color: '#fff', 
                marginBottom: '1rem', 
                fontSize: '1.3rem',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                Required Documents for VAT Analysis
              </h2>
              <p style={{ 
                color: 'rgba(255,255,255,0.8)', 
                fontSize: '0.9rem',
                marginBottom: '1.5rem',
                textAlign: 'center'
              }}>
                Please ensure all documents are complete and up to date
              </p>

              {/* Document Cards Grid - All Equal Size */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                {requiredDocuments.map((doc, index) => (
                  <div
                    key={index}
                    style={{
                      background: '#0f172a',
                      color: '#fff',
                      borderRadius: '12px',
                      padding: '1rem',
                      border: '2px solid rgba(255, 255, 255, 0.1)',
                      boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.75rem',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      height: '140px',
                      minHeight: '140px',
                      maxHeight: '140px',
                      width: '100%',
                      boxSizing: 'border-box',
                      margin: 0
                    }}
                    onMouseOver={(e) => {
                      e.target.style.transform = 'translateY(-4px)';
                      e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }}
                  >
                    {/* Icon container */}
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, #0f172a 0%, #1e293b 100%)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      color: '#fff',
                      flexShrink: 0,
                      position: 'relative',
                      zIndex: 2,
                      boxShadow: `0 4px 10px rgba(15, 23, 42, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)`
                    }}>
                      {doc.icon}
                    </div>
                    {/* Content */}
                    <div style={{ 
                      textAlign: 'center',
                      position: 'relative',
                      zIndex: 2,
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}>
                      <h3 style={{ 
                        color: '#fff', 
                        marginBottom: '0.5rem', 
                        fontSize: '0.9rem',
                        fontWeight: '700',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
                        letterSpacing: '0.2px',
                        lineHeight: '1.2',
                        margin: '0 0 0.5rem 0'
                      }}>
                        {doc.title}
                      </h3>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.85)', 
                        margin: 0, 
                        fontSize: '0.7rem',
                        lineHeight: '1.4',
                        textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)',
                        padding: '0 0.5rem',
                        marginBottom: '0.5rem'
                      }}>
                        {doc.description}
                      </p>
                      <p style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        margin: 0, 
                        fontSize: '0.6rem',
                        fontStyle: 'italic',
                        background: 'rgba(255, 255, 255, 0.1)',
                        padding: '0.3rem 0.8rem',
                        borderRadius: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}>
                        {doc.formats}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ 
                display: 'flex', 
                justifyContent: 'center',
                marginTop: '1.5rem'
              }}>
                <button
                  onClick={handleNext}
                  style={{
                    background: '#0f172a',
                    color: '#fff',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.6rem 1.2rem',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(10px)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(0,0,0,0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
                  }}
                >
                  Proceed
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Year & Quarter Selection + Upload */}
          {step === 1 && (
            <div style={{ 
              background: '#0f172a', 
              borderRadius: '12px', 
              padding: '1rem', 
              marginBottom: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h2 style={{ 
                color: '#fff', 
                marginBottom: '0.75rem', 
                fontSize: '1.1rem',
                fontWeight: '600',
                textAlign: 'center'
              }}>
                Select VAT Return Period
              </h2>

              {/* Year Selection */}
              <div style={{ 
                marginBottom: '1.5rem',
                background: '#0f172a',
                padding: '1rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <h4 style={{ 
                  color: '#bfc9da', 
                  fontSize: '0.9rem', 
                  fontWeight: '500',
                  marginBottom: '0.75rem'
                }}>
                  Select Year
                </h4>
                <div style={{ 
                  display: 'flex', 
                  gap: '0.75rem', 
                  flexWrap: 'wrap'
                }}>
                  {years.map(year => (
                    <button
                      key={year}
                      onClick={() => setSelectedYear(year)}
                      style={{
                        background: selectedYear === year ? '#ec4899' : '#1e293b',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.6rem 1.2rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                      }}
                      onMouseOver={(e) => {
                        if (selectedYear !== year) {
                          e.target.style.background = '#334155';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (selectedYear !== year) {
                          e.target.style.background = '#1e293b';
                        }
                      }}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quarter Selection */}
              <div style={{ 
                marginBottom: '1.5rem',
                background: '#0f172a',
                padding: '1rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <h4 style={{ 
                  color: '#bfc9da', 
                  fontSize: '0.9rem', 
                  fontWeight: '500',
                  marginBottom: '0.75rem'
                }}>
                  Select Period
                </h4>
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.75rem'
                }}>
                  {quarters.map(quarter => (
                    <button
                      key={quarter.id}
                      onClick={() => setSelectedQuarter(quarter.id)}
                      style={{
                        background: selectedQuarter === quarter.id ? '#ec4899' : '#1e293b',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.6rem 1rem',
                        fontSize: '0.9rem',
                        fontWeight: '600',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                      }}
                      onMouseOver={(e) => {
                        if (selectedQuarter !== quarter.id) {
                          e.target.style.background = '#334155';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (selectedQuarter !== quarter.id) {
                          e.target.style.background = '#1e293b';
                        }
                      }}
                    >
                      {quarter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Section - Only show when both year and quarter are selected */}
              {selectedQuarter && (
                <div style={{ 
                  marginBottom: '2rem',
                  background: '#0f172a',
                  padding: '1.5rem',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  textAlign: 'center'
                }}>
                  <h4 style={{ 
                    color: '#bfc9da', 
                    fontSize: '1rem', 
                    fontWeight: '500',
                    marginBottom: '1rem'
                  }}>
                    Upload Documents for {selectedYear} - {quarters.find(q => q.id === selectedQuarter)?.label}
                  </h4>
                  
                  {/* Two Options */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '1rem',
                    marginBottom: '0.75rem'
                  }}>
                    {/* Choose Files Option */}
                    <div style={{
                      border: '2px dashed rgba(255, 255, 255, 0.3)',
                      borderRadius: '8px',
                      padding: '1.5rem',
                      textAlign: 'center',
                      background: 'rgba(255, 255, 255, 0.05)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '150px'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                    >
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        style={{
                          position: 'absolute',
                          opacity: 0,
                          width: '100%',
                          height: '100%',
                          cursor: 'pointer'
                        }}
                      />
                      <FaUpload style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '0.75rem' }} />
                      <h5 style={{ color: '#fff', fontSize: '1rem', fontWeight: '600', marginBottom: '0.4rem' }}>
                        Choose Files
                      </h5>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', margin: 0 }}>
                        Upload your VAT documents manually
                      </p>
                    </div>

                    {/* Import from Base Company Option */}
                    <div style={{
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderRadius: '8px',
                      padding: '1.5rem',
                      textAlign: 'center',
                      background: 'rgba(255, 255, 255, 0.05)',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: '150px'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.5)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                    onClick={() => {
                      // Import from base company functionality
                      console.log('Import from base company clicked');
                      // You can add the import logic here
                    }}
                    >
                      <FaBuilding style={{ fontSize: '2.5rem', color: '#4f46e5', marginBottom: '0.75rem' }} />
                      <h5 style={{ color: '#fff', fontSize: '1rem', fontWeight: '600', marginBottom: '0.4rem' }}>
                        Import from Base Company
                      </h5>
                      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem', margin: 0 }}>
                        Import documents from your base company records
                      </p>
                    </div>
                  </div>

                  {/* Uploaded Files List */}
                  {uploadedFiles.length > 0 && (
                    <div style={{ 
                      marginTop: '1rem',
                      textAlign: 'left'
                    }}>
                      <h5 style={{ 
                        color: '#fff', 
                        fontSize: '0.9rem',
                        marginBottom: '0.5rem'
                      }}>
                        Uploaded Files ({uploadedFiles.length}):
                      </h5>
                      <div style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '8px',
                        padding: '1rem',
                        maxHeight: '200px',
                        overflowY: 'auto'
                      }}>
                        {uploadedFiles.map((file, index) => (
                          <div key={index} style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0.75rem',
                            marginBottom: '0.5rem',
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: '8px',
                            border: '1px solid rgba(255,255,255,0.1)'
                          }}>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              flex: 1
                            }}>
                              <div style={{
                                color: 'rgba(255,255,255,0.7)',
                                fontSize: '1rem'
                              }}>
                                📄
                              </div>
                              <div style={{
                                color: 'rgba(255,255,255,0.9)',
                                fontSize: '0.9rem',
                                fontWeight: '500'
                              }}>
                                {file.name}
                              </div>
                              <div style={{
                                color: 'rgba(255,255,255,0.6)',
                                fontSize: '0.8rem',
                                marginLeft: '0.5rem'
                              }}>
                                ({(file.size / 1024).toFixed(1)} KB)
                              </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div style={{
                              display: 'flex',
                              gap: '0.5rem',
                              flexWrap: 'wrap'
                            }}>
                              <button
                                onClick={() => handleViewFile(file)}
                                style={{
                                  background: 'rgba(255, 255, 255, 0.1)',
                                  color: '#fff',
                                  border: '1px solid rgba(255,255,255,0.3)',
                                  borderRadius: '6px',
                                  padding: '0.4rem 0.8rem',
                                  fontSize: '0.7rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  minWidth: '60px'
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                                  e.target.style.transform = 'translateY(-1px)';
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                                  e.target.style.transform = 'translateY(0)';
                                }}
                              >
                                View
                              </button>
                              <button
                                onClick={() => console.log(`Analyze ${file.name}`)}
                                style={{
                                  background: '#ec4899',
                                  color: '#fff',
                                  border: '1px solid #ec4899',
                                  borderRadius: '6px',
                                  padding: '0.4rem 0.8rem',
                                  fontSize: '0.7rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  minWidth: '60px'
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.background = '#f97316';
                                  e.target.style.borderColor = '#f97316';
                                  e.target.style.transform = 'translateY(-1px)';
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.background = '#ec4899';
                                  e.target.style.borderColor = '#ec4899';
                                  e.target.style.transform = 'translateY(0)';
                                }}
                              >
                                Analyze
                              </button>
                              <button
                                onClick={() => handleDownloadFile(file)}
                                style={{
                                  background: '#059669',
                                  color: '#fff',
                                  border: '1px solid #059669',
                                  borderRadius: '6px',
                                  padding: '0.4rem 0.8rem',
                                  fontSize: '0.7rem',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.3s ease',
                                  minWidth: '60px'
                                }}
                                onMouseOver={(e) => {
                                  e.target.style.background = '#10b981';
                                  e.target.style.borderColor = '#10b981';
                                  e.target.style.transform = 'translateY(-1px)';
                                }}
                                onMouseOut={(e) => {
                                  e.target.style.background = '#059669';
                                  e.target.style.borderColor = '#059669';
                                  e.target.style.transform = 'translateY(0)';
                                }}
                              >
                                Download
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginTop: '1.5rem'
              }}>
                <button
                  onClick={handleBack}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '6px',
                    padding: '0.6rem 1.2rem',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!selectedQuarter || uploadedFiles.length === 0}
                  style={{
                    background: (!selectedQuarter || uploadedFiles.length === 0) ? '#6b7280' : '#0f172a',
                    color: '#fff',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '6px',
                    padding: '0.6rem 1.2rem',
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    cursor: (!selectedQuarter || uploadedFiles.length === 0) ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  Process Documents
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Processing */}
          {step === 2 && (
            <div style={{ 
              background: '#0f172a', 
              borderRadius: '12px', 
              padding: '1.5rem', 
              marginBottom: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <h2 style={{ 
                color: '#fff', 
                marginBottom: '1rem', 
                fontSize: '1.3rem',
                fontWeight: '600'
              }}>
                Processing Documents
              </h2>
              
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '2rem',
                marginBottom: '2rem'
              }}>
                {/* Spinner */}
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: '4px solid rgba(255, 255, 255, 0.1)',
                  borderTop: '4px solid #ec4899',
                  animation: 'spin 1s linear infinite'
                }}>
                  <FaSpinner style={{ 
                    fontSize: '2rem', 
                    color: '#ec4899',
                    margin: '20px'
                  }} />
                </div>

                {/* Progress Bar */}
                <div style={{
                  width: '100%',
                  maxWidth: '400px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  borderRadius: '10px',
                  height: '8px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${processingProgress}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #ec4899, #f97316)',
                    borderRadius: '10px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>

                {/* Progress Text */}
                <div style={{ color: '#fff', fontSize: '1.1rem', fontWeight: '500' }}>
                  {processingProgress}% Complete
                </div>

                {/* Status Messages */}
                <div style={{ 
                  color: 'rgba(255,255,255,0.8)', 
                  fontSize: '0.9rem',
                  maxWidth: '400px'
                }}>
                  {processingProgress < 30 && "Uploading files..."}
                  {processingProgress >= 30 && processingProgress < 60 && "Extracting invoice data..."}
                  {processingProgress >= 60 && processingProgress < 90 && "Analyzing VAT calculations..."}
                  {processingProgress >= 90 && "Generating report..."}
                </div>
              </div>

              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginTop: '2rem'
              }}>
                <button
                  onClick={handleBack}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={processingProgress < 100}
                  style={{
                    background: processingProgress < 100 ? '#6b7280' : '#0f172a',
                    color: '#fff',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: processingProgress < 100 ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  View Report
                </button>
              </div>
            </div>
          )}

          {/* Step 4: VAT Report */}
          {step === 3 && (
            <div style={{ 
              background: '#0f172a', 
              borderRadius: '12px', 
              padding: '1.5rem', 
              marginBottom: '1rem',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              textAlign: 'center'
            }}>
              <h2 style={{ 
                color: '#fff', 
                marginBottom: '1rem', 
                fontSize: '1.3rem',
                fontWeight: '600'
              }}>
                VAT Analysis Report
              </h2>
              
              {/* Report Content */}
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                padding: '2rem',
                marginBottom: '2rem',
                textAlign: 'left'
              }}>
                <h3 style={{ 
                  color: '#fff', 
                  fontSize: '1.1rem',
                  marginBottom: '1rem',
                  borderBottom: '1px solid rgba(255,255,255,0.2)',
                  paddingBottom: '0.5rem'
                }}>
                  VAT Summary for {selectedYear} - {quarters.find(q => q.id === selectedQuarter)?.label}
                </h3>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Total Sales</div>
                    <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: '600' }}>€125,450.00</div>
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>Total Purchases</div>
                    <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: '600' }}>€89,230.00</div>
                  </div>
                  <div style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '1rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>VAT Due</div>
                    <div style={{ color: '#ec4899', fontSize: '1.2rem', fontWeight: '600' }}>€7,244.00</div>
                  </div>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.5rem' }}>VAT Categories</h4>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem' }}>
                    <div>• Standard Rate (21%): €6,344.50</div>
                    <div>• Reduced Rate (9%): €899.50</div>
                    <div>• Zero Rate: €0.00</div>
                  </div>
                </div>

                <div style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  padding: '1rem',
                  borderRadius: '8px'
                }}>
                  <h4 style={{ color: '#fff', fontSize: '1rem', marginBottom: '0.5rem' }}>Net VAT Position</h4>
                  <div style={{ color: '#10b981', fontSize: '1.1rem', fontWeight: '600' }}>
                    Net VAT to Pay: €7,244.00
                  </div>
                </div>
              </div>
              
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                marginTop: '2rem'
              }}>
                <button
                  onClick={handleBack}
                  style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Back
                </button>
                <button
                  onClick={() => navigate('/tax')}
                  style={{
                    background: '#0f172a',
                    color: '#fff',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '8px',
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 3px 10px rgba(0,0,0,0.2)',
                    backdropFilter: 'blur(10px)'
                  }}
                >
                  Download Report
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* File Viewer Modal */}
      {viewingFile && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '20px'
        }}
        onClick={closeViewer}
        >
          <div style={{
            background: '#0f172a',
            borderRadius: '12px',
            padding: '2rem',
            maxWidth: '90vw',
            maxHeight: '90vh',
            overflow: 'auto',
            position: 'relative',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}
          onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              paddingBottom: '1rem'
            }}>
              <h3 style={{
                color: '#fff',
                fontSize: '1.2rem',
                fontWeight: '600',
                margin: 0
              }}>
                {viewingFile.name}
              </h3>
              <button
                onClick={closeViewer}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.2)';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                }}
              >
                ×
              </button>
            </div>

            {/* File Content */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '8px',
              padding: '1rem',
              minHeight: '400px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '1rem'
            }}>
              {viewingFile.type.startsWith('image/') ? (
                <img
                  src={URL.createObjectURL(viewingFile)}
                  alt={viewingFile.name}
                  style={{
                    maxWidth: '100%',
                    maxHeight: '60vh',
                    borderRadius: '8px',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
                  }}
                />
              ) : viewingFile.type === 'application/pdf' ? (
                <iframe
                  src={URL.createObjectURL(viewingFile)}
                  style={{
                    width: '100%',
                    height: '60vh',
                    border: 'none',
                    borderRadius: '8px'
                  }}
                  title={viewingFile.name}
                />
              ) : (
                <div style={{
                  textAlign: 'center',
                  color: 'rgba(255, 255, 255, 0.7)'
                }}>
                  <div style={{
                    fontSize: '3rem',
                    marginBottom: '1rem'
                  }}>
                    📄
                  </div>
                  <div style={{
                    fontSize: '1.1rem',
                    marginBottom: '0.5rem'
                  }}>
                    {viewingFile.name}
                  </div>
                  <div style={{
                    fontSize: '0.9rem'
                  }}>
                    File size: {(viewingFile.size / 1024).toFixed(1)} KB
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    marginTop: '1rem',
                    color: 'rgba(255, 255, 255, 0.5)'
                  }}>
                    This file type cannot be previewed. Use the Download button to view the file.
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '1rem'
            }}>
              <button
                onClick={() => handleDownloadFile(viewingFile)}
                style={{
                  background: '#059669',
                  color: '#fff',
                  border: '1px solid #059669',
                  borderRadius: '8px',
                  padding: '0.75rem 1.5rem',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#10b981';
                  e.target.style.borderColor = '#10b981';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = '#059669';
                  e.target.style.borderColor = '#059669';
                }}
              >
                Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VATPeriodSelector; 