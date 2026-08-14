import { useMemo, useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'

const initialInventory = [
  {
    id: 1,
    year: 2022,
    make: 'Toyota',
    model: 'RAV4 XLE',
    mileage: '31,220 mi',
    price: 27995,
    image:
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
  },
  {
    id: 2,
    year: 2021,
    make: 'Honda',
    model: 'Accord Sport',
    mileage: '42,110 mi',
    price: 24450,
    image:
      'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
  },
  {
    id: 3,
    year: 2020,
    make: 'Ford',
    model: 'F-150 XLT',
    mileage: '56,870 mi',
    price: 31900,
    image:
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
    status: 'Available',
  },
]

const testimonials = [
  {
    id: 1,
    quote:
      'EZcar made buying our daughter\'s first car stress-free. Honest pricing and no pressure.',
    name: 'The Nelson Family',
  },
  {
    id: 2,
    quote:
      'They helped us compare options and find the perfect SUV in one afternoon.',
    name: 'Chris M.',
  },
  {
    id: 3,
    quote:
      'Scheduling a test drive was simple, and the team answered every question.',
    name: 'Ariana R.',
  },
]

const employees = [
  {
    name: 'Sam Rivera',
    role: 'Owner & Sales Manager',
    phone: '(555) 210-1001',
    email: 'sam@ezcarfamily.com',
  },
  {
    name: 'Mia Patel',
    role: 'Inventory Specialist',
    phone: '(555) 210-1002',
    email: 'mia@ezcarfamily.com',
  },
  {
    name: 'Jordan Lee',
    role: 'Customer Care',
    phone: '(555) 210-1003',
    email: 'jordan@ezcarfamily.com',
  },
]

const formatMoney = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

function HomePage({ newestAdditions }) {
  return (
    <main className="page-content">
      <section className="hero">
        <div>
          <p className="eyebrow">Family Owned Used Car Dealership</p>
          <h1>Find dependable vehicles at fair prices.</h1>
          <p className="hero-copy">
            We hand-pick every vehicle and make your buying process simple,
            transparent, and friendly.
          </p>
          <Link className="button" to="/inventory">
            Browse Inventory
          </Link>
        </div>
      </section>

      <section>
        <div className="section-title-row">
          <h2>Newest Additions</h2>
          <Link to="/inventory">View all inventory</Link>
        </div>
        <div className="card-grid">
          {newestAdditions.map((car) => (
            <article className="vehicle-card" key={car.id}>
              <img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} />
              <div className="vehicle-card-body">
                <h3>
                  {car.year} {car.make} {car.model}
                </h3>
                <p>{car.mileage}</p>
                <p className="price">{formatMoney(car.price)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function InventoryPage({ inventory, onSchedule }) {
  const [drafts, setDrafts] = useState({})

  const updateDraft = (carId, field, value) => {
    setDrafts((prev) => ({
      ...prev,
      [carId]: {
        ...prev[carId],
        [field]: value,
      },
    }))
  }

  return (
    <main className="page-content">
      <h1>Inventory</h1>
      <p className="page-description">
        View all available vehicles and schedule your test drive today.
      </p>
      <div className="card-grid">
        {inventory.map((car) => {
          const draft = drafts[car.id] || {}
          return (
            <article className="vehicle-card" key={car.id}>
              <img src={car.image} alt={`${car.year} ${car.make} ${car.model}`} />
              <div className="vehicle-card-body">
                <h3>
                  {car.year} {car.make} {car.model}
                </h3>
                <p>{car.mileage}</p>
                <p className="price">{formatMoney(car.price)}</p>
                <p className={`status ${car.status === 'Sold' ? 'sold' : ''}`}>
                  {car.status}
                </p>
                <div className="button-row">
                  <button type="button" className="ghost-button">
                    See Details
                  </button>
                </div>

                <div className="schedule-form">
                  <h4>Schedule a Test Drive</h4>
                  <label>
                    Name
                    <input
                      type="text"
                      value={draft.customerName || ''}
                      onChange={(event) =>
                        updateDraft(car.id, 'customerName', event.target.value)
                      }
                    />
                  </label>
                  <label>
                    Date & Time
                    <input
                      type="datetime-local"
                      value={draft.dateTime || ''}
                      onChange={(event) =>
                        updateDraft(car.id, 'dateTime', event.target.value)
                      }
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      onSchedule(car, draft)
                      setDrafts((prev) => ({
                        ...prev,
                        [car.id]: { customerName: '', dateTime: '' },
                      }))
                    }}
                    disabled={car.status === 'Sold'}
                  >
                    Schedule a Test Drive
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}

function TestimonialsPage() {
  return (
    <main className="page-content">
      <h1>Testimonials</h1>
      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.id}>
            <p>“{item.quote}”</p>
            <strong>{item.name}</strong>
          </article>
        ))}
      </div>
    </main>
  )
}

function ContactPage() {
  return (
    <main className="page-content">
      <h1>Contact Us</h1>
      <p className="page-description">
        Reach out to any of our team members below.
      </p>
      <div className="employee-grid">
        {employees.map((employee) => (
          <article className="employee-card" key={employee.email}>
            <h3>{employee.name}</h3>
            <p>{employee.role}</p>
            <p>
              <a href={`tel:${employee.phone.replace(/[^\d]/g, '')}`}>
                {employee.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${employee.email}`}>{employee.email}</a>
            </p>
          </article>
        ))}
      </div>
    </main>
  )
}

function AdminPage({ inventory, appointments, onAddCar, onUpdateCar }) {
  const [newCar, setNewCar] = useState({
    year: '',
    make: '',
    model: '',
    mileage: '',
    price: '',
    image: '',
  })
  const [edits, setEdits] = useState({})

  const sortedAppointments = useMemo(
    () =>
      [...appointments].sort(
        (a, b) => new Date(a.dateTime).valueOf() - new Date(b.dateTime).valueOf(),
      ),
    [appointments],
  )

  return (
    <main className="page-content">
      <h1>Admin</h1>

      <section className="admin-section">
        <h2>Add New Inventory</h2>
        <form
          className="admin-form"
          onSubmit={(event) => {
            event.preventDefault()
            onAddCar(newCar)
            setNewCar({
              year: '',
              make: '',
              model: '',
              mileage: '',
              price: '',
              image: '',
            })
          }}
        >
          <input
            placeholder="Year"
            type="number"
            value={newCar.year}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, year: event.target.value }))
            }
            required
          />
          <input
            placeholder="Make"
            value={newCar.make}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, make: event.target.value }))
            }
            required
          />
          <input
            placeholder="Model"
            value={newCar.model}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, model: event.target.value }))
            }
            required
          />
          <input
            placeholder="Mileage (e.g. 29,500 mi)"
            value={newCar.mileage}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, mileage: event.target.value }))
            }
            required
          />
          <input
            placeholder="Price"
            type="number"
            value={newCar.price}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, price: event.target.value }))
            }
            required
          />
          <input
            placeholder="Image URL"
            type="url"
            value={newCar.image}
            onChange={(event) =>
              setNewCar((prev) => ({ ...prev, image: event.target.value }))
            }
            required
          />
          <button type="submit">Add Vehicle</button>
        </form>
      </section>

      <section className="admin-section">
        <h2>Update Existing Listings</h2>
        <div className="admin-listings">
          {inventory.map((car) => {
            const edit = edits[car.id] || {}
            return (
              <div className="admin-listing-card" key={car.id}>
                <strong>
                  {car.year} {car.make} {car.model}
                </strong>
                <label>
                  Price
                  <input
                    type="number"
                    value={edit.price ?? car.price}
                    onChange={(event) =>
                      setEdits((prev) => ({
                        ...prev,
                        [car.id]: {
                          ...prev[car.id],
                          price: Number(event.target.value),
                        },
                      }))
                    }
                  />
                </label>
                <label>
                  Status
                  <select
                    value={edit.status ?? car.status}
                    onChange={(event) =>
                      setEdits((prev) => ({
                        ...prev,
                        [car.id]: {
                          ...prev[car.id],
                          status: event.target.value,
                        },
                      }))
                    }
                  >
                    <option value="Available">Available</option>
                    <option value="Sold">Sold</option>
                  </select>
                </label>
                <button type="button" onClick={() => onUpdateCar(car.id, edit)}>
                  Save Update
                </button>
              </div>
            )
          })}
        </div>
      </section>

      <section className="admin-section">
        <h2>Scheduled Test Drives Calendar</h2>
        {sortedAppointments.length === 0 ? (
          <p>No appointments yet.</p>
        ) : (
          <div className="appointment-calendar">
            {sortedAppointments.map((appointment) => (
              <article className="appointment-card" key={appointment.id}>
                <h3>
                  {new Date(appointment.dateTime).toLocaleDateString()} at{' '}
                  {new Date(appointment.dateTime).toLocaleTimeString([], {
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </h3>
                <p>
                  <strong>{appointment.customerName}</strong> -{' '}
                  {appointment.vehicleTitle}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

function App() {
  const [inventory, setInventory] = useState(initialInventory)
  const [appointments, setAppointments] = useState([])

  const newestAdditions = useMemo(() => [...inventory].slice(-3).reverse(), [inventory])

  const addCar = (draft) => {
    const parsedYear = Number(draft.year)
    const parsedPrice = Number(draft.price)
    if (
      Number.isNaN(parsedYear) ||
      Number.isNaN(parsedPrice) ||
      !draft.make ||
      !draft.model ||
      !draft.mileage ||
      !draft.image
    ) {
      return
    }

    setInventory((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        year: parsedYear,
        make: draft.make.trim(),
        model: draft.model.trim(),
        mileage: draft.mileage.trim(),
        price: parsedPrice,
        image: draft.image.trim(),
        status: 'Available',
      },
    ])
  }

  const updateCar = (carId, updates) => {
    setInventory((prev) =>
      prev.map((car) => {
        if (car.id !== carId) {
          return car
        }

        const nextPrice = Number(updates.price)
        return {
          ...car,
          price: Number.isNaN(nextPrice) ? car.price : nextPrice,
          status: updates.status ?? car.status,
        }
      }),
    )
  }

  const scheduleTestDrive = (car, draft) => {
    if (!draft.customerName || !draft.dateTime || car.status === 'Sold') {
      return
    }

    setAppointments((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        customerName: draft.customerName.trim(),
        dateTime: draft.dateTime,
        vehicleTitle: `${car.year} ${car.make} ${car.model}`,
      },
    ])
  }

  return (
    <BrowserRouter>
      <div className="site-shell">
        <header className="site-header">
          <Link className="brand" to="/">
            EZcar Family Auto
          </Link>
          <nav>
            <ul className="nav-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/inventory">Inventory</Link>
              </li>
              <li>
                <Link to="/testimonials">Testimonials</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/admin">Admin</Link>
              </li>
            </ul>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage newestAdditions={newestAdditions} />} />
          <Route
            path="/inventory"
            element={<InventoryPage inventory={inventory} onSchedule={scheduleTestDrive} />}
          />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/admin"
            element={
              <AdminPage
                inventory={inventory}
                appointments={appointments}
                onAddCar={addCar}
                onUpdateCar={updateCar}
              />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
