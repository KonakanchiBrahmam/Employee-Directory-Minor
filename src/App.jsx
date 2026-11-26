import { useState, useMemo, useEffect } from 'react';
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Users,
  X,
  RotateCcw,
  UserX,
} from 'lucide-react';
import './App.css';

const INITIAL_EMPLOYEES = [
  {
    id: 1,
    name: 'Aarav Sharma',
    role: 'Frontend Developer',
    department: 'Engineering',
    email: 'aarav.sharma@company.com',
    phone: '+91 98765 43210',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: 2,
    name: 'Priya Nair',
    role: 'UI/UX Designer',
    department: 'Design',
    email: 'priya.nair@company.com',
    phone: '+91 98234 56789',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: 3,
    name: 'Rohan Verma',
    role: 'Product Manager',
    department: 'Product',
    email: 'rohan.verma@company.com',
    phone: '+91 98111 22334',
    photo: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    role: 'Backend Developer',
    department: 'Engineering',
    email: 'sneha.reddy@company.com',
    phone: '+91 97654 32109',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    id: 5,
    name: 'Karthik Rao',
    role: 'HR Specialist',
    department: 'Human Resources',
    email: 'karthik.rao@company.com',
    phone: '+91 99001 12233',
    photo: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    id: 6,
    name: 'Meera Iyer',
    role: 'Marketing Lead',
    department: 'Marketing',
    email: 'meera.iyer@company.com',
    phone: '+91 98450 67890',
    photo: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
];

const EMPTY_FORM = {
  name: '',
  role: '',
  department: '',
  email: '',
  phone: '',
  photo: '',
};

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

export default function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employee_directory_data');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedRole, setSelectedRole] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [brokenImages, setBrokenImages] = useState({});

  useEffect(() => {
    localStorage.setItem('employee_directory_data', JSON.stringify(employees));
  }, [employees]);

  const departments = useMemo(() => {
    const unique = new Set(employees.map((emp) => emp.department).filter(Boolean));
    return ['All', ...Array.from(unique).sort()];
  }, [employees]);

  const roles = useMemo(() => {
    const unique = new Set(employees.map((emp) => emp.role).filter(Boolean));
    return ['All', ...Array.from(unique).sort()];
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesName = emp.name
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());
      const matchesDept =
        selectedDepartment === 'All' || emp.department === selectedDepartment;
      const matchesRole =
        selectedRole === 'All' || emp.role === selectedRole;

      return matchesName && matchesDept && matchesRole;
    });
  }, [employees, searchTerm, selectedDepartment, selectedRole]);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
    setIsModalOpen(true);
  };

  const openEditModal = (employee) => {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      role: employee.role,
      department: employee.department,
      email: employee.email,
      phone: employee.phone,
      photo: employee.photo || '',
    });
    setFormError('');
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData(EMPTY_FORM);
    setFormError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.role.trim() ||
      !formData.department.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setFormError('Please fill in all required fields.');
      return;
    }

    if (editingId !== null) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingId
            ? { ...emp, ...formData, name: formData.name.trim() }
            : emp
        )
      );
    } else {
      const newEmployee = {
        id: Date.now(),
        ...formData,
        name: formData.name.trim(),
      };
      setEmployees((prev) => [newEmployee, ...prev]);
    }

    closeModal();
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name}?`)) {
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('All');
    setSelectedRole('All');
  };

  const handleResetSampleData = () => {
    setEmployees(INITIAL_EMPLOYEES);
    setBrokenImages({});
    handleResetFilters();
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-title-group">
          <div className="header-icon">
            <Users size={26} />
          </div>
          <div>
            <h1>Employee Directory</h1>
            <p>Manage and browse your organization&apos;s team members</p>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="btn btn-secondary"
            onClick={handleResetSampleData}
            title="Restore default sample employees"
          >
            <RotateCcw size={16} />
            Reset Data
          </button>
          <button className="btn btn-primary" onClick={openAddModal}>
            <Plus size={18} />
            Add Employee
          </button>
        </div>
      </header>

      {/* Search and Filter Controls */}
      <section className="controls-bar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search employees by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="filters-group">
          <div className="filter-select-wrapper">
            <Building2 size={16} className="filter-icon" />
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              aria-label="Filter by department"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === 'All' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-select-wrapper">
            <Briefcase size={16} className="filter-icon" />
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              aria-label="Filter by role"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role === 'All' ? 'All Roles' : role}
                </option>
              ))}
            </select>
          </div>

          {(searchTerm || selectedDepartment !== 'All' || selectedRole !== 'All') && (
            <button className="btn btn-link" onClick={handleResetFilters}>
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* Results Count */}
      <div className="results-summary">
        Showing <strong>{filteredEmployees.length}</strong> of{' '}
        <strong>{employees.length}</strong> employees
      </div>

      {/* Employee Grid or Empty State */}
      {filteredEmployees.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <UserX size={40} />
          </div>
          <h2>No matching employees found</h2>
          <p>
            No employees match your current search or filter criteria. Try
            adjusting your filters or adding a new employee.
          </p>
          <button className="btn btn-primary" onClick={handleResetFilters}>
            Reset Search & Filters
          </button>
        </div>
      ) : (
        <main className="employee-grid">
          {filteredEmployees.map((emp) => {
            const showFallback = !emp.photo || brokenImages[emp.id];

            return (
              <article key={emp.id} className="employee-card">
                <div className="card-top">
                  {showFallback ? (
                    <div className="avatar-fallback">{getInitials(emp.name)}</div>
                  ) : (
                    <img
                      src={emp.photo}
                      alt={emp.name}
                      className="employee-photo"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [emp.id]: true }))
                      }
                    />
                  )}

                  <div className="card-actions">
                    <button
                      className="icon-btn edit-btn"
                      onClick={() => openEditModal(emp)}
                      title="Edit employee"
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="icon-btn delete-btn"
                      onClick={() => handleDelete(emp.id, emp.name)}
                      title="Delete employee"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="card-body">
                  <h3 className="employee-name">{emp.name}</h3>
                  <p className="employee-role">{emp.role}</p>
                  <span className="department-badge">{emp.department}</span>

                  <div className="contact-info">
                    <a href={`mailto:${emp.email}`} className="contact-item">
                      <Mail size={15} />
                      <span>{emp.email}</span>
                    </a>
                    <a href={`tel:${emp.phone}`} className="contact-item">
                      <Phone size={15} />
                      <span>{emp.phone}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </main>
      )}

      {/* Add / Edit Modal Form */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editingId !== null ? 'Edit Employee' : 'Add New Employee'}</h2>
              <button className="icon-btn" onClick={closeModal} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="employee-form">
              {formError && <div className="form-error">{formError}</div>}

              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="e.g., Ananya Gupta"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="role">Role *</label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="e.g., Software Engineer"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="department">Department *</label>
                  <input
                    id="department"
                    name="department"
                    type="text"
                    placeholder="e.g., Engineering"
                    value={formData.department}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="photo">Photo URL (Optional)</label>
                <input
                  id="photo"
                  name="photo"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={formData.photo}
                  onChange={handleInputChange}
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId !== null ? 'Save Changes' : 'Add Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}