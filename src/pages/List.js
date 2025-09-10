import React from 'react';

function List() {
  const jobs = [
    {
      id: 1,
      title: "Social Media Assistant",
      company: "Nomad",
      location: "Paris, France",
      type: "Full Time",
      tags: ["Marketing", "Design"],
      logo: "🛡️",
      logoColor: "#10b981",
      applicants: "6 applied of 10 capacity"
    },



    {
      id: 2,
      title: "Brand Designer", 
      company: "Dropbox",
      location: "San Francisco, USA",
      type: "Full Time",
      tags: ["Marketing", "Design"],
      logo: "📦",
      logoColor: "#3b82f6",
      applicants: "2 applied of 10 capacity"
    },
    {
      id: 3,
      title: "Interactive Developer",
      company: "Terraform",
      location: "Hamburg, Germany", 
      type: "Full Time",
      tags: ["Marketing", "Design"],
      logo: "🔷",
      logoColor: "#06b6d4",
      applicants: "8 applied of 12 capacity"
    },
    {
      id: 4,
      title: "Email Marketing",
      company: "Revolut",
      location: "Madrid, Spain",
      type: "Full Time", 
      tags: ["Marketing", "Design"],
      logo: "R",
      logoColor: "#000",
      applicants: "0 applied of 10 capacity"
    },

    
    {
      id: 5,
      title: "Lead Engineer",
      company: "Canva",
      location: "Ankara, Turkey",
      type: "Full Time",
      tags: ["Marketing", "Design"], 
      logo: "🎨",
      logoColor: "#06b6d4",
      applicants: "5 applied of 10 capacity"
    },
    {
      id: 6,
      title: "Product Designer",
      company: "ClassDojo",
      location: "Manchester, UK",
      type: "Full Time",
      tags: ["Marketing", "Design"],
      logo: "🔗",
      logoColor: "#3b82f6",
      applicants: "5 applied"
    },
    {
      id: 7,
      title: "Customer Manager", 
      company: "Pitch",
      location: "Berlin, Germany",
      type: "Full Time",
      tags: ["Marketing", "Design"],
      logo: "⚫",
      logoColor: "#000",
      applicants: "5 applied"
    }
  ];

  return (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '2rem',
      minHeight: '100vh'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        gap: '2rem'
      }}>
               <div style={{
          width: '280px',
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          height: 'fit-content'
        }}>
         
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              
              Type of Employment
              <span style={{ fontSize: '0.8rem', transform: 'rotate(180deg)' }}>▲</span>
            </h3>
            {[
              { label: 'Full-time', count: 3 },
              { label: 'Part-Time', count: 5 },
              { label: 'Remote', count: 2 },
              { label: 'Internship', count: 24 },
              { label: 'Contract', count: 3 }
            ].map((item, index) => (
              <label key={index} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.75rem',
                cursor: 'pointer'
              }}>

                <input 
                  type="checkbox" 
                  style={{ marginRight: '0.75rem', accentColor: '#2563eb' }}
                />
                <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                  {item.label} ({item.count})
                </span>
              </label>
            ))}
          </div>

                    <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600', 
              color: '#1f2937',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              Categories
              <span style={{ fontSize: '0.8rem', transform: 'rotate(180deg)' }}>▲</span>
            </h3>

            {[
              { label: 'Design', count: 24 },
              { label: 'Sales', count: 3 },
              { label: 'Marketing', count: 3 },
              { label: 'Business', count: 3 },
              { label: 'Human Resource', count: 6 },
              { label: 'Finance', count: 4 },
              { label: 'Engineering', count: 4 },
              { label: 'Technology', count: 5 }
            ].map((item, index) => (
              <label key={index} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.75rem',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox" 
                  defaultChecked={item.label === 'Design' || item.label === 'Technology'}
                  style={{ marginRight: '0.75rem', accentColor: '#2563eb' }}
                />
                <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                  {item.label} ({item.count})
                </span>
              </label>
            ))}
          </div>

          
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1f2937', 
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              Job Level
              <span style={{ fontSize: '0.8rem', transform: 'rotate(180deg)' }}>▲</span>
            </h3>
            {[
              { label: 'Entry Level', count: 57 },
              { label: 'Mid Level', count: 3 },
              { label: 'Senior Level', count: 5 },
              { label: 'Director', count: 12 },
              { label: 'VP or Above', count: 8 }
            ].map((item, index) => (
              <label key={index} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.75rem',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  defaultChecked={item.label === 'Director'}
                  style={{ marginRight: '0.75rem', accentColor: '#2563eb' }}
                />
                <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                  {item.label} ({item.count})
                </span>
              </label>
            ))}
          </div>

         
          <div>
            <h3 style={{
              fontSize: '1rem',
              fontWeight: '600',
              color: '#1f2937',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              Salary Range
              <span style={{ fontSize: '0.8rem', transform: 'rotate(180deg)' }}>▲</span>
            </h3>
            {[
              { label: '$700 - $1000', count: 4 },
              { label: '$100 - $1500', count: 6 },
              { label: '$1500 - $2000', count: 10 },
              { label: '$3000 or above', count: 4 }
            ].map((item, index) => (
              <label key={index} style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.75rem',
                cursor: 'pointer'
              }}>
                <input 
                  type="checkbox"
                  defaultChecked={item.label === '$3000 or above'}
                  style={{ marginRight: '0.75rem', accentColor: '#2563eb' }}
                />
                <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>
                  {item.label} ({item.count})
                </span>
              </label>
            ))}
          </div>
        </div>

        
        <div style={{ flex: 1 }}>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <div>
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: '#1f2937',
                marginBottom: '0.25rem'
              }}>
                All Jobs
              </h2>
              <p style={{
                color: '#6b7280',
                fontSize: '0.9rem'
              }}>
                Showing 73 results
              </p>
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <span style={{ color: '#6b7280', fontSize: '0.9rem' }}>Sort by:</span>
              <select style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                border: '1px solid #d1d5db',
                fontSize: '0.9rem',
                backgroundColor: 'white'
              }}>
                <option>Most relevant</option>
              </select>
              <div style={{
                display: 'flex',
                gap: '0.25rem'
              }}>
                <button style={{
                  padding: '0.5rem',
                  backgroundColor: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  ⊞
                </button>
                <button style={{
                  padding: '0.5rem',
                  backgroundColor: 'white',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}>
                  ☰
                </button>
              </div>
            </div>
          </div>

         
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {jobs.map((job) => (
              <div key={job.id} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                border: '1px solid #e5e7eb',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                
                <div style={{
                  width: '48px',
                  height: '48px',
                  backgroundColor: job.logoColor === '#000' ? '#f3f4f6' : `${job.logoColor}20`,
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: job.logoColor,
                  flexShrink: 0
                }}>
                  {job.logo}
                </div>

               
                <div style={{ flex: 1 }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    color: '#1f2937',
                    marginBottom: '0.25rem'
                  }}>
                    {job.title}
                  </h3>
                  <p style={{
                    color: '#6b7280',
                    fontSize: '0.9rem',
                    marginBottom: '0.75rem'
                  }}>
                    {job.company} • {job.location}
                  </p>
                  <div style={{
                    display: 'flex',
                    gap: '0.5rem'
                  }}>
                    <span style={{
                      backgroundColor: '#dbeafe',
                      color: '#1e40af',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.75rem',
                      fontWeight: '500'
                    }}>
                      {job.type}
                    </span>
                    {job.tags.map((tag, index) => (
                      <span key={index} style={{
                        backgroundColor: index === 0 ? '#fef3c7' : '#e0f2fe',
                        color: index === 0 ? '#92400e' : '#1e40af',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                
                <div style={{
                  textAlign: 'right',
                  flexShrink: 0
                }}>
                  <button style={{
                    backgroundColor: '#2563eb',
                    color: 'white',
                    padding: '0.75rem 1.5rem',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '0.9rem',
                    fontWeight: '500',
                    cursor: 'pointer',
                    marginBottom: '0.5rem'
                  }}>
                    Apply
                  </button>
                  <p style={{
                    color: '#9ca3af',
                    fontSize: '0.8rem'
                  }}>
                    {job.applicants}
                  </p>
                </div>
              </div>
            ))}
          </div>

          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '0.5rem',
            marginTop: '2rem'
          }}>
            
              
            
            

          </div>
        </div>
      </div>
    </div>
  );
}

export default List;