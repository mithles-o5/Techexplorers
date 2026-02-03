import { useState, useEffect } from 'react';
import { LogOut, Search, Trash2, ArrowUpDown } from 'lucide-react';

function HomePage({ user, onLogout }) {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 5;

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/students');
      const data = await response.json();
      if (data.success) {
        setStudents(data.data);
        setFilteredStudents(data.data);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (!query) {
      setFilteredStudents(students);
      setCurrentPage(1);
      return;
    }

    const results = students.filter(student =>
      student.name.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredStudents(results);
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const sortedStudents = () => {
    const sorted = [...filteredStudents];
    sorted.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (sortField === 'name') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
      } else {
        return bVal > aVal ? 1 : bVal < aVal ? -1 : 0;
      }
    });
    return sorted;
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure?')) {
      const newList = filteredStudents.filter(s => s.id !== id);
      setFilteredStudents(newList);
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const getPaginatedData = () => {
    const sorted = sortedStudents();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sorted.slice(startIndex, endIndex);
  };

  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedData = getPaginatedData();

  return (
    <div className="homepage-container">
      <div className="homepage-header">
        <div className="header-content">
          <h1>Dashboard - Welcome, {user.name}</h1>
          <p>Student ID: {user.id}</p>
        </div>
        <button onClick={onLogout} className="logout-button">
          <LogOut size={18} />
          Logout
        </button>
      </div>

      <div className="dashboard-card">
        <div className="section-title">
          <h2>All Registered Students</h2>
        </div>

        <div className="search-section">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
          <span className="result-count">
            {filteredStudents.length} result(s) found
          </span>
        </div>

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : filteredStudents.length === 0 ? (
          <div className="no-results">No students found</div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="students-table">
                <thead>
                  <tr>
                    <th onClick={() => handleSort('id')} className="sortable">
                      ID <ArrowUpDown size={14} />
                    </th>
                    <th onClick={() => handleSort('name')} className="sortable">
                      Name <ArrowUpDown size={14} />
                    </th>
                    <th onClick={() => handleSort('age')} className="sortable">
                      Age <ArrowUpDown size={14} />
                    </th>
                    <th onClick={() => handleSort('email')} className="sortable">
                      Email <ArrowUpDown size={14} />
                    </th>
                    <th onClick={() => handleSort('score')} className="sortable">
                      Score <ArrowUpDown size={14} />
                    </th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>
                        <a href={`mailto:${student.email}`} className="email-link">
                          {student.email}
                        </a>
                      </td>
                      <td>
                        <span className={`score-badge ${student.score >= 70 ? 'high' : 'low'}`}>
                          {student.score}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="delete-button"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="page-button"
              >
                First
              </button>
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="page-button"
              >
                Previous
              </button>

              <div className="page-info">
                Page {currentPage} of {totalPages}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="page-button"
              >
                Next
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="page-button"
              >
                Last
              </button>

              <input
                type="number"
                min="1"
                max={totalPages}
                value={currentPage}
                onChange={(e) => {
                  const page = parseInt(e.target.value);
                  setCurrentPage(page);
                }}
                className="page-input"
                placeholder="Go to page"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default HomePage;
