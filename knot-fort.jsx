import React, { useState, useEffect } from 'react';
import { ShoppingBag, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';

// Book data structure
const BOOKS = {
  flagship: {
    id: 'ink-feet',
    title: 'THE INK FEET',
    author: 'Ugochukwu C. David',
    price: 24.99,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80',
    summary: 'A transformative journey through the written word, exploring how knowledge becomes action and thoughts crystallize into wisdom. This masterwork challenges readers to walk in the footsteps of literary giants while forging their own intellectual path.'
  },
  wings: {
    'Wing I': {
      title: 'Personal Development',
      description: 'Strategies for internal growth and resilience.',
      books: [
        { id: 'atomic-self', title: 'Atomic Self', author: 'James Clear', price: 18.99, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80' },
        { id: 'mindful-mastery', title: 'Mindful Mastery', author: 'Cal Newport', price: 22.50, cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&q=80' },
        { id: 'resilient-mind', title: 'The Resilient Mind', author: 'Angela Duckworth', price: 19.99, cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300&q=80' },
        { id: 'habits-architect', title: 'The Habits Architect', author: 'B.J. Fogg', price: 21.00, cover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&q=80' }
      ]
    },
    'Wing II': {
      title: 'Academic Excellence',
      description: 'Mastering the art of scholarly success.',
      books: [
        { id: 'scholars-compass', title: "The Scholar's Compass", author: 'Barbara Oakley', price: 23.99, cover: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&q=80' },
        { id: 'cognitive-edge', title: 'Cognitive Edge', author: 'Daniel Willingham', price: 20.50, cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&q=80' },
        { id: 'academic-alchemy', title: 'Academic Alchemy', author: 'Carol Dweck', price: 24.00, cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=80' },
        { id: 'thesis-craft', title: 'The Thesis Craft', author: 'Umberto Eco', price: 26.99, cover: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=300&q=80' }
      ]
    },
    'Wing III': {
      title: 'Marriage & Relationships',
      description: 'Building a foundation for lasting partnership.',
      books: [
        { id: 'covenant-promise', title: 'The Covenant Promise', author: 'Gary Chapman', price: 17.99, cover: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&q=80' },
        { id: 'sacred-union', title: 'Sacred Union', author: 'John Gottman', price: 21.50, cover: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=300&q=80' },
        { id: 'partnership-paradigm', title: 'Partnership Paradigm', author: 'Esther Perel', price: 19.99, cover: 'https://images.unsplash.com/photo-1529590041665-d0f2d6c7a90a?w=300&q=80' },
        { id: 'marriage-canvas', title: 'The Marriage Canvas', author: 'Sue Johnson', price: 18.50, cover: 'https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?w=300&q=80' }
      ]
    },
    'Wing IV': {
      title: 'Ministerial Exegesis',
      description: 'The scholarly path to spiritual leadership.',
      books: [
        { id: 'hermeneutic-journey', title: 'The Hermeneutic Journey', author: 'Gordon Fee', price: 28.99, cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80' },
        { id: 'textual-tapestry', title: 'Textual Tapestry', author: 'N.T. Wright', price: 25.50, cover: 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=300&q=80' },
        { id: 'exegetical-foundations', title: 'Exegetical Foundations', author: 'D.A. Carson', price: 27.00, cover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=300&q=80' },
        { id: 'pastoral-scholar', title: 'The Pastoral Scholar', author: 'Eugene Peterson', price: 22.99, cover: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&q=80' }
      ]
    }
  }
};

const KnotFort = () => {
  const [smartMode, setSmartMode] = useState(false);
  const [port, setPort] = useState([]);
  const [showPort, setShowPort] = useState(false);
  const [scrollPositions, setScrollPositions] = useState({});
  const [menuOpen, setMenuOpen] = useState(false);

  const addToPort = (book) => {
    setPort(prev => {
      const exists = prev.find(item => item.id === book.id);
      if (exists) {
        return prev.map(item => 
          item.id === book.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  const removeFromPort = (bookId) => {
    setPort(prev => prev.filter(item => item.id !== bookId));
  };

  const updateQuantity = (bookId, delta) => {
    setPort(prev => prev.map(item => {
      if (item.id === bookId) {
        const newQty = Math.max(0, item.quantity + delta);
        return newQty === 0 ? null : { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean));
  };

  const calculateTotal = () => {
    const subtotal = port.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = smartMode && port.length > 1 ? subtotal * 0.075 : 0;
    return { subtotal, discount, total: subtotal - discount };
  };

  const scroll = (wingKey, direction) => {
    const container = document.getElementById(`wing-${wingKey}`);
    if (container) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMenuOpen(false);
    }
  };

  const { subtotal, discount, total } = calculateTotal();

  return (
    <div style={{
      fontFamily: "'Cormorant Garamond', 'Playfair Display', serif",
      backgroundColor: '#FAFAF8',
      minHeight: '100vh',
      color: '#1a1a1a'
    }}>
      {/* Global Header */}
      <header style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #e5e5e0',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        padding: '1.5rem 0'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 3rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Hamburger Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              transition: 'all 0.3s ease'
            }}
          >
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#1a1a1a',
              transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none'
            }} />
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#1a1a1a',
              transition: 'all 0.3s ease',
              opacity: menuOpen ? 0 : 1
            }} />
            <div style={{
              width: '24px',
              height: '2px',
              backgroundColor: '#1a1a1a',
              transition: 'all 0.3s ease',
              transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none'
            }} />
          </button>

          <h1 style={{
            fontSize: '2rem',
            fontWeight: '400',
            letterSpacing: '0.15em',
            margin: 0
          }}>KNOT FORT</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '3rem' }}>
            {/* Smart Collection Mode Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#666'
              }}>Smart Collection Mode</span>
              <button
                onClick={() => setSmartMode(!smartMode)}
                style={{
                  width: '56px',
                  height: '28px',
                  borderRadius: '14px',
                  border: 'none',
                  backgroundColor: smartMode ? '#C9A961' : '#ddd',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: '3px',
                  left: smartMode ? '31px' : '3px',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }} />
              </button>
            </div>

            {/* The Port */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowPort(!showPort)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  position: 'relative',
                  padding: '0.5rem'
                }}
              >
                <ShoppingBag size={24} color="#1a1a1a" />
                {port.length > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    backgroundColor: '#C9A961',
                    color: 'white',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontFamily: "'Inter', sans-serif"
                  }}>
                    {port.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>

              {/* Port Dropdown */}
              {showPort && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: '100%',
                  marginTop: '1rem',
                  backgroundColor: 'white',
                  border: '1px solid #e5e5e0',
                  borderRadius: '4px',
                  padding: '2rem',
                  minWidth: '400px',
                  maxHeight: '500px',
                  overflowY: 'auto',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
                }}>
                  <h3 style={{
                    fontSize: '1.5rem',
                    fontWeight: '400',
                    marginBottom: '1.5rem',
                    borderBottom: '1px solid #e5e5e0',
                    paddingBottom: '1rem'
                  }}>The Port</h3>

                  {port.length === 0 ? (
                    <p style={{
                      fontFamily: "'Inter', sans-serif",
                      color: '#666',
                      textAlign: 'center',
                      padding: '2rem'
                    }}>Your collection is empty</p>
                  ) : (
                    <>
                      {port.map(item => (
                        <div key={item.id} style={{
                          display: 'flex',
                          gap: '1rem',
                          marginBottom: '1.5rem',
                          paddingBottom: '1.5rem',
                          borderBottom: '1px solid #f0f0f0'
                        }}>
                          <img 
                            src={item.cover} 
                            alt={item.title}
                            style={{
                              width: '60px',
                              height: '80px',
                              objectFit: 'cover',
                              borderRadius: '2px'
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <h4 style={{
                              fontSize: '1rem',
                              fontWeight: '400',
                              margin: '0 0 0.25rem 0'
                            }}>{item.title}</h4>
                            <p style={{
                              fontFamily: "'Inter', sans-serif",
                              fontSize: '0.875rem',
                              color: '#666',
                              margin: '0 0 0.5rem 0'
                            }}>{item.author}</p>
                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '1rem'
                            }}>
                              <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                border: '1px solid #e5e5e0',
                                borderRadius: '4px',
                                padding: '0.25rem'
                              }}>
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '0.25rem 0.5rem',
                                    fontFamily: "'Inter', sans-serif"
                                  }}>−</button>
                                <span style={{
                                  fontFamily: "'Inter', sans-serif",
                                  minWidth: '20px',
                                  textAlign: 'center'
                                }}>{item.quantity}</span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: '0.25rem 0.5rem',
                                    fontFamily: "'Inter', sans-serif"
                                  }}>+</button>
                              </div>
                              <span style={{
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: '500'
                              }}>${(item.price * item.quantity).toFixed(2)}</span>
                              <button
                                onClick={() => removeFromPort(item.id)}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  cursor: 'pointer',
                                  color: '#999',
                                  marginLeft: 'auto',
                                  fontFamily: "'Inter', sans-serif",
                                  fontSize: '0.875rem'
                                }}>Remove</button>
                            </div>
                          </div>
                        </div>
                      ))}

                      <div style={{
                        marginTop: '1.5rem',
                        paddingTop: '1.5rem',
                        borderTop: '2px solid #1a1a1a'
                      }}>
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          marginBottom: '0.5rem',
                          fontFamily: "'Inter', sans-serif"
                        }}>
                          <span>Subtotal</span>
                          <span>${subtotal.toFixed(2)}</span>
                        </div>
                        {smartMode && port.length > 1 && discount > 0 && (
                          <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginBottom: '0.5rem',
                            fontFamily: "'Inter', sans-serif",
                            color: '#C9A961'
                          }}>
                            <span>Smart Collection</span>
                            <span>−${discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '1.25rem',
                          fontWeight: '500',
                          marginTop: '1rem'
                        }}>
                          <span>Total</span>
                          <span>${total.toFixed(2)}</span>
                        </div>

                        <button style={{
                          width: '100%',
                          backgroundColor: '#C9A961',
                          color: 'white',
                          border: 'none',
                          padding: '1rem',
                          marginTop: '1.5rem',
                          cursor: 'pointer',
                          fontFamily: "'Inter', sans-serif",
                          fontSize: '0.875rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseOver={e => e.target.style.backgroundColor = '#B89951'}
                        onMouseOut={e => e.target.style.backgroundColor = '#C9A961'}
                        >
                          Proceed to Checkout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Menu Overlay */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            textAlign: 'center',
            maxWidth: '600px',
            padding: '3rem'
          }}>
            {/* Close button */}
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                top: '2rem',
                right: '3rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.5rem'
              }}
            >
              <X size={32} color="#1a1a1a" />
            </button>

            {/* Navigation Links */}
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              marginBottom: '4rem'
            }}>
              <button
                onClick={() => scrollToSection('hero')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '2.5rem',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: '400',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                  color: '#1a1a1a'
                }}
                onMouseOver={e => e.target.style.color = '#C9A961'}
                onMouseOut={e => e.target.style.color = '#1a1a1a'}
              >
                Home
              </button>

              <button
                onClick={() => {
                  setShowPort(true);
                  setMenuOpen(false);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '2.5rem',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: '400',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                  color: '#1a1a1a'
                }}
                onMouseOver={e => e.target.style.color = '#C9A961'}
                onMouseOut={e => e.target.style.color = '#1a1a1a'}
              >
                The Port
              </button>

              <button
                onClick={() => scrollToSection('library-wings')}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '2.5rem',
                  fontFamily: "'Cormorant Garamond', serif",
                  fontWeight: '400',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                  color: '#1a1a1a'
                }}
                onMouseOver={e => e.target.style.color = '#C9A961'}
                onMouseOut={e => e.target.style.color = '#1a1a1a'}
              >
                Library Wings
              </button>
            </nav>

            {/* Affiliate Button */}
            <div style={{
              borderTop: '1px solid #e5e5e0',
              paddingTop: '3rem'
            }}>
              <button
                style={{
                  backgroundColor: '#C9A961',
                  color: 'white',
                  border: '2px solid #C9A961',
                  padding: '1.25rem 3rem',
                  cursor: 'pointer',
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.875rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  transition: 'all 0.3s ease',
                  borderRadius: '2px'
                }}
                onMouseOver={e => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#C9A961';
                }}
                onMouseOut={e => {
                  e.target.style.backgroundColor = '#C9A961';
                  e.target.style.color = 'white';
                }}
              >
                Join the Affiliate Circle
              </button>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.875rem',
                color: '#666',
                marginTop: '1rem',
                fontStyle: 'italic'
              }}>
                Share wisdom, earn rewards
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section - About the Author */}
      <section id="hero" style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '6rem 3rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <div>
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
            alt="Author"
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              borderRadius: '4px'
            }}
          />
        </div>
        <div>
          <h2 style={{
            fontSize: '2.5rem',
            fontWeight: '400',
            lineHeight: '1.3',
            marginBottom: '2rem',
            fontStyle: 'italic'
          }}>
            "Books are a culmination of people's experiences; we use them to get ahead."
          </h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.125rem',
            lineHeight: '1.8',
            color: '#444',
            marginBottom: '1.5rem'
          }}>
            Ugochukwu C. David is a distinguished author, scholar, and thought leader whose work bridges the intersection of personal development, academic excellence, and spiritual wisdom. With over two decades of experience in both ministerial leadership and educational innovation, his writings have transformed thousands of lives across continents.
          </p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.125rem',
            lineHeight: '1.8',
            color: '#444'
          }}>
            His philosophy is simple yet profound: knowledge without application is merely decoration. Through his carefully curated collection, he invites readers to not just consume information, but to embark on transformative journeys that reshape perspectives and redefine possibilities.
          </p>
        </div>
      </section>

      {/* Featured Masterpiece - THE INK FEET */}
      <section style={{
        backgroundColor: 'white',
        borderTop: '1px solid #e5e5e0',
        borderBottom: '1px solid #e5e5e0',
        padding: '6rem 0'
      }}>
        <div style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '0 3rem',
          textAlign: 'center'
        }}>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.2em',
            color: '#C9A961',
            marginBottom: '2rem'
          }}>Featured Masterpiece</p>

          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem'
          }}>
            <img 
              src={BOOKS.flagship.cover}
              alt={BOOKS.flagship.title}
              style={{
                width: '280px',
                height: 'auto',
                boxShadow: '20px 20px 60px rgba(0,0,0,0.15)',
                transform: 'perspective(1000px) rotateY(-5deg)',
                transition: 'transform 0.3s ease'
              }}
              onMouseOver={e => e.target.style.transform = 'perspective(1000px) rotateY(0deg) scale(1.05)'}
              onMouseOut={e => e.target.style.transform = 'perspective(1000px) rotateY(-5deg)'}
            />

            <div>
              <h3 style={{
                fontSize: '3rem',
                fontWeight: '400',
                marginBottom: '0.5rem',
                letterSpacing: '0.05em'
              }}>{BOOKS.flagship.title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.125rem',
                color: '#666',
                marginBottom: '2rem'
              }}>by {BOOKS.flagship.author}</p>

              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1.125rem',
                lineHeight: '1.8',
                color: '#444',
                marginBottom: '2rem',
                maxWidth: '600px',
                margin: '0 auto 2rem'
              }}>{BOOKS.flagship.summary}</p>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2rem',
                marginTop: '2rem'
              }}>
                <span style={{
                  fontSize: '2rem',
                  fontWeight: '400'
                }}>${BOOKS.flagship.price}</span>

                <button
                  onClick={() => addToPort(BOOKS.flagship)}
                  style={{
                    backgroundColor: '#C9A961',
                    color: 'white',
                    border: 'none',
                    padding: '1rem 3rem',
                    cursor: 'pointer',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.875rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseOver={e => e.target.style.backgroundColor = '#B89951'}
                  onMouseOut={e => e.target.style.backgroundColor = '#C9A961'}
                >
                  Add to Collection
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Library Wings */}
      <section id="library-wings" style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '6rem 3rem'
      }}>
        {Object.entries(BOOKS.wings).map(([wingKey, wing]) => (
          <div key={wingKey} style={{ marginBottom: '5rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '2rem',
                fontWeight: '400',
                marginBottom: '0.5rem'
              }}>{wingKey}: {wing.title}</h3>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem',
                color: '#666',
                fontStyle: 'italic'
              }}>{wing.description}</p>
            </div>

            <div style={{ position: 'relative' }}>
              {/* Scroll buttons */}
              <button
                onClick={() => scroll(wingKey, 'left')}
                style={{
                  position: 'absolute',
                  left: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'white',
                  border: '1px solid #e5e5e0',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={e => {
                  e.target.style.backgroundColor = '#C9A961';
                  e.target.style.borderColor = '#C9A961';
                }}
                onMouseOut={e => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.borderColor = '#e5e5e0';
                }}
              >
                <ChevronLeft size={20} />
              </button>

              <button
                onClick={() => scroll(wingKey, 'right')}
                style={{
                  position: 'absolute',
                  right: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: 'white',
                  border: '1px solid #e5e5e0',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={e => {
                  e.target.style.backgroundColor = '#C9A961';
                  e.target.style.borderColor = '#C9A961';
                }}
                onMouseOut={e => {
                  e.target.style.backgroundColor = 'white';
                  e.target.style.borderColor = '#e5e5e0';
                }}
              >
                <ChevronRight size={20} />
              </button>

              {/* Scrollable container */}
              <div
                id={`wing-${wingKey}`}
                style={{
                  display: 'flex',
                  gap: '2rem',
                  overflowX: 'auto',
                  scrollBehavior: 'smooth',
                  paddingBottom: '1rem',
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none'
                }}
              >
                {wing.books.map((book, idx) => (
                  <div
                    key={book.id}
                    style={{
                      minWidth: '280px',
                      opacity: idx === wing.books.length - 1 ? 0.5 : 1,
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <div style={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e5e0',
                      borderRadius: '4px',
                      padding: '1.5rem',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={e => {
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseOut={e => {
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                    >
                      <img 
                        src={book.cover}
                        alt={book.title}
                        style={{
                          width: '100%',
                          height: '320px',
                          objectFit: 'cover',
                          borderRadius: '2px',
                          marginBottom: '1rem'
                        }}
                      />
                      <h4 style={{
                        fontSize: '1.25rem',
                        fontWeight: '400',
                        marginBottom: '0.5rem'
                      }}>{book.title}</h4>
                      <p style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.875rem',
                        color: '#666',
                        marginBottom: '1rem'
                      }}>{book.author}</p>
                      
                      <div style={{
                        marginTop: 'auto',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '1rem',
                        borderTop: '1px solid #f0f0f0'
                      }}>
                        <span style={{
                          fontSize: '1.5rem',
                          fontWeight: '400'
                        }}>${book.price}</span>
                        <button
                          onClick={() => addToPort(book)}
                          style={{
                            backgroundColor: '#C9A961',
                            color: 'white',
                            border: 'none',
                            padding: '0.75rem 1.5rem',
                            cursor: 'pointer',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.75rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.1em',
                            transition: 'all 0.3s ease',
                            borderRadius: '2px'
                          }}
                          onMouseOver={e => e.target.style.backgroundColor = '#B89951'}
                          onMouseOut={e => e.target.style.backgroundColor = '#C9A961'}
                        >
                          Add to Collection
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#1a1a1a',
        color: 'white',
        padding: '4rem 3rem',
        marginTop: '6rem'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          textAlign: 'center'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '400',
            letterSpacing: '0.15em',
            marginBottom: '1rem'
          }}>KNOT FORT</h2>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            color: '#999',
            letterSpacing: '0.1em'
          }}>CURATED KNOWLEDGE FOR ELEVATED MINDS</p>
        </div>
      </footer>

      {/* Hide scrollbar */}
      <style>{`
        #wing-Wing\\ I::-webkit-scrollbar,
        #wing-Wing\\ II::-webkit-scrollbar,
        #wing-Wing\\ III::-webkit-scrollbar,
        #wing-Wing\\ IV::-webkit-scrollbar {
          display: none;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

// Sage Access - Hidden Admin Route
const SageAccess = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });

  return (
    <div style={{
      backgroundColor: '#0a0a0a',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Cormorant Garamond', serif"
    }}>
      <div style={{
        backgroundColor: '#1a1a1a',
        padding: '4rem',
        borderRadius: '4px',
        border: '1px solid #333',
        maxWidth: '400px',
        width: '100%'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: '400',
          letterSpacing: '0.15em',
          color: '#C9A961',
          marginBottom: '0.5rem',
          textAlign: 'center'
        }}>SAGE</h1>
        <p style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: '0.75rem',
          color: '#666',
          textAlign: 'center',
          letterSpacing: '0.2em',
          marginBottom: '3rem',
          textTransform: 'uppercase'
        }}>Administrative Access</p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              color: '#999',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>Username</label>
            <input 
              type="text"
              value={credentials.username}
              onChange={e => setCredentials({...credentials, username: e.target.value})}
              style={{
                width: '100%',
                backgroundColor: '#0a0a0a',
                border: '1px solid #333',
                color: 'white',
                padding: '1rem',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem'
              }}
            />
          </div>

          <div>
            <label style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.75rem',
              color: '#999',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '0.5rem'
            }}>Password</label>
            <input 
              type="password"
              value={credentials.password}
              onChange={e => setCredentials({...credentials, password: e.target.value})}
              style={{
                width: '100%',
                backgroundColor: '#0a0a0a',
                border: '1px solid #333',
                color: 'white',
                padding: '1rem',
                fontFamily: "'Inter', sans-serif",
                fontSize: '1rem'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: '#C9A961',
              color: 'white',
              border: 'none',
              padding: '1rem',
              cursor: 'pointer',
              fontFamily: "'Inter', sans-serif",
              fontSize: '0.875rem',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              marginTop: '1rem',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={e => e.target.style.backgroundColor = '#B89951'}
            onMouseOut={e => e.target.style.backgroundColor = '#C9A961'}
          >
            Access
          </button>
        </form>
      </div>
    </div>
  );
};

// Main App with Router
const App = () => {
  const [route, setRoute] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (route === '/sage') {
    return <SageAccess />;
  }

  return <KnotFort />;
};

export default App;
