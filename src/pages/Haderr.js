import React from 'react';

function Headerr() {
  return (
    <div style={{
      backgroundColor: '#f1f5f9',
      minHeight: '100vh',
      padding: '0'
    }}>
      
      <nav style={{
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        

        <div style={{
          display: 'flex',
          alignItems: 'center'
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            backgroundColor: '#2563eb',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '0.75rem'
          }}>
            <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>J</span>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937' }}>JobHuntly</span>
        </div>

        

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem'
        }}>
          <a href="#" style={{
            color: '#2563eb',
            textDecoration: 'none',
            fontWeight: '500',
            borderBottom: '2px solid #2563eb',
            paddingBottom: '0.25rem'
          }}>
            Find Jobs
          </a>
          <a href="#" style={{
            color: '#6b7280',
            textDecoration: 'none',
            fontWeight: '500'
          }}>
            Browse Companies
          </a>
        </div>

        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <a href="#" style={{
            color: '#2563eb',
            textDecoration: 'none',
            fontWeight: '500'
          }}>
            Login
          </a>
          <button style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '0.5rem 1.5rem',
            borderRadius: '6px',
            border: 'none',
            fontSize: '0.9rem',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            Sign up
          </button>
        </div>
      </nav>

      
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '4rem 2rem 2rem',
        textAlign: 'center'
      }}>
        
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 'bold',
          color: '#1f2937',
          marginBottom: '1rem',
          lineHeight: '1.2'
        }}>
          Find your <span style={{ color: '#06b6d4' }}>dream job</span>
        </h1>

        
        <div style={{
          width: '200px',
          height: '3px',
          backgroundColor: '#06b6d4',
          margin: '0 auto 2rem',
          borderRadius: '2px'
        }}></div>

        




        <p style={{
          fontSize: '1.1rem',
          color: '#6b7280',
          marginBottom: '3rem',
          maxWidth: '600px',
          margin: '0 auto 3rem'
        }}>
          Find your next career at companies like HubSpot, Nike, and Dropbox
        </p>

        
        <div style={{
          backgroundColor: 'white',
          padding: '1rem',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          display: 'flex',
          gap: '1rem',
          maxWidth: '800px',
          margin: '0 auto 2rem',
          alignItems: 'center'
        }}>
          

          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem'
          }}>
            <span style={{ color: '#9ca3af', fontSize: '1.2rem' }}>🔍</span>
            <input
              type="text"
              placeholder="Job title or keyword"
              style={{
                border: 'none',
                outline: 'none',
                fontSize: '1rem',
                color: '#374151',
                flex: 1,
                backgroundColor: 'transparent'
              }}
            />
          </div>

          
          <div style={{
            width: '1px',
            height: '40px',
            backgroundColor: '#e5e7eb'
          }}></div>

          
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.75rem'
          }}>
            <span style={{ color: '#9ca3af', fontSize: '1.2rem' }}>📍</span>
            <input
              type="text"
              placeholder="Florence, Italy"
              style={{
                border: 'none',
                outline: 'none',
                fontSize: '1rem',
                color: '#374151',
                flex: 1,
                backgroundColor: 'transparent'
              }}
            />
          </div>

          
          <button style={{
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '0.75rem 2rem',
            borderRadius: '8px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: '500',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}>
            Search
          </button>
        </div>

        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <span style={{
            color: '#9ca3af',
            fontSize: '0.9rem'
          }}>
            Popular:
          </span>
          {['UI Designer', 'UX Researcher', 'Android', 'Admin'].map((tag, index) => (
            <span key={index} style={{
              color: '#6b7280',
              fontSize: '0.9rem',
              padding: '0.25rem 0.75rem',
              backgroundColor: 'white',
              borderRadius: '20px',
              cursor: 'pointer',
              border: '1px solid #e5e7eb'
            }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Headerr;