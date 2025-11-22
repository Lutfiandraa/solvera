# Penjelasan Fungsi-Fungsi Penting

## 📁 Custom Hook - useJobs.js

### `useJobs()`
Custom hook untuk mengelola state dan logic jobs.

**Fungsi:**
- Mengelola state: jobs, loading, error, page, search, total
- Fetch data jobs dari API
- Generate totalPages dari total items
- Handle pagination dan search

**Return:**
- `jobs` - Array data jobs
- `loading` - Boolean loading state
- `error` - String error message
- `page` - Number current page
- `totalPages` - Number total pages
- `total` - Number total items
- `search` - String search query
- `setPage` - Function untuk change page
- `setSearch` - Function untuk change search

---

### `fetchJobs()`
Async function untuk fetch data jobs dari API.

**Fungsi:**
- Set loading state ke true
- Clear error state
- Hitung skip berdasarkan page
- Panggil getJobs service
- Update jobs dan total dari response
- Handle error jika terjadi
- Set loading state ke false di finally

**Dependencies:** `[search, page]` - Re-fetch jika search atau page berubah

---

### `handlePageChange(newPage)`
Function untuk handle perubahan page.

**Fungsi:**
- Validasi newPage (min 1, max totalPages)
- Update page state
- Scroll ke atas dengan smooth behavior

**Parameter:**
- `newPage` - Number, page yang ingin dituju

---

### `handleSearchChange(newSearch)`
Function untuk handle perubahan search query.

**Fungsi:**
- Update search state
- Reset page ke 1 (karena search baru)

**Parameter:**
- `newSearch` - String, search query baru

---

## 📁 Service - job.service.js

### `getJobs({ search, limit, skip })`
Async function untuk fetch jobs dari backend API.

**Fungsi:**
- Build query parameters (limit, skip, search)
- Fetch ke `/api/jobs` endpoint
- Handle response dan error
- Return data jobs

**Parameter:**
- `search` - String, search query (default: '')
- `limit` - Number, items per page (default: 10)
- `skip` - Number, pagination offset (default: 0)

**Return:** Object dengan `jobs` array dan `total` number

**Error Handling:**
- Throw error jika response tidak OK
- Throw error dengan message yang jelas

---

## 📁 Component - SearchBar.jsx

### `SearchBar({ value, onChange })`
Component untuk search input dengan debounce.

**Props:**
- `value` - String, controlled value
- `onChange` - Function, callback saat value berubah

**Fungsi:**
- Menampilkan input search
- Debounce 500ms sebelum trigger onChange
- Sync dengan value prop dari parent

**Features:**
- Debounce 500ms untuk mengurangi API calls
- useCallback untuk optimize handleChange
- Auto sync dengan value prop

---

## 📁 Component - App.jsx

### `App()`
Main component aplikasi.

**Fungsi:**
- Menggunakan useJobs hook untuk data
- Render SearchBar, JobList, dan Pagination
- Handle loading, error, dan empty states
- Lazy load JobCard untuk performance

**Features:**
- useMemo untuk memoize jobList
- Lazy loading dengan React.lazy
- Suspense untuk loading state
- Error Boundary wrapper

---

### `jobList` (useMemo)
Memoized job list component.

**Fungsi:**
- Render loading spinner jika loading
- Render error message jika error
- Render empty message jika no jobs
- Render grid JobCard jika ada data

**Dependencies:** `[jobs, loading, error]` - Re-render jika salah satu berubah

---

## 📁 Component - JobCard.jsx

### `JobCard({ title, company, location, description })`
Component untuk menampilkan card job individual.

**Props:**
- `title` - String, job title
- `company` - String, company name
- `location` - String, job location
- `description` - String, job description

**Fungsi:**
- Menampilkan informasi job dalam card format
- Handle click event (console.log untuk detail)
- Styling dengan TailwindCSS

**Features:**
- React.memo untuk prevent unnecessary re-render
- Hover effect dengan transition
- Clickable dengan cursor pointer
- Responsive design

---

## 📁 Component - Pagination.jsx

### `Pagination({ page, totalPages, onPageChange })`
Component untuk navigasi pagination.

**Props:**
- `page` - Number, current page
- `totalPages` - Number, total pages available
- `onPageChange` - Function, callback saat page berubah

**Fungsi:**
- Menampilkan tombol Previous/Next
- Menampilkan page numbers (maksimal 5 visible)
- Handle ellipsis (...) untuk banyak pages
- Disable button jika di page pertama/terakhir

**Features:**
- React.memo untuk optimization
- useCallback untuk semua handlers
- Smart page number calculation (getPageNumbers)
- Auto hide jika totalPages <= 1

---

### `getPageNumbers()`
Function untuk menghitung page numbers yang ditampilkan.

**Fungsi:**
- Hitung start dan end page numbers
- Maksimal 5 page numbers visible
- Handle ellipsis di awal dan akhir
- Return object dengan pages array, start, dan end

**Logic:**
- Start dari page - 2 (center current page)
- End sampai page + 2 atau totalPages
- Adjust jika terlalu dekat dengan awal/akhir

---

### `handlePrev()`
Function untuk navigate ke page sebelumnya.

**Fungsi:**
- Validasi page > 1
- Panggil onPageChange dengan page - 1

---

### `handleNext()`
Function untuk navigate ke page berikutnya.

**Fungsi:**
- Validasi page < totalPages
- Panggil onPageChange dengan page + 1

---

### `handlePageClick(pageNum)`
Function untuk navigate ke page tertentu.

**Fungsi:**
- Panggil onPageChange dengan pageNum yang dipilih

**Parameter:**
- `pageNum` - Number, page yang ingin dituju

---

## 📁 Component - ErrorBoundary.jsx

### `ErrorBoundary`
Class component untuk catch error di React component tree.

**Fungsi:**
- Catch error dari child components
- Tampilkan error UI jika terjadi error
- Log error ke console untuk debugging
- Provide reload button untuk recovery

**Lifecycle Methods:**
- `getDerivedStateFromError()` - Update state saat error terjadi
- `componentDidCatch()` - Log error information

**Features:**
- Class component (required untuk Error Boundary)
- User-friendly error message
- Reload functionality
- Prevent app crash

---

## 📁 Entry Point - main.jsx

### `ReactDOM.createRoot()`
Entry point aplikasi React.

**Fungsi:**
- Render App component ke DOM
- Setup React StrictMode untuk development
- Import global CSS (TailwindCSS)

**Features:**
- React 18 createRoot API
- StrictMode untuk detect problems
- CSS import untuk styling

---

## 📁 Backend - server/index.js

### `app.get('/api/jobs', ...)`
API endpoint untuk fetch jobs dari dummyjson.com.

**Fungsi:**
- Menerima query params: search, limit, skip
- Build query untuk dummyjson API
- Fetch dari https://dummyjson.com/jobs
- Return data ke frontend

**Query Parameters:**
- `search` - String, search query (dikonversi ke 'q' untuk dummyjson)
- `limit` - Number, items per page (default: 10)
- `skip` - Number, pagination offset (default: 0)

**Response:**
- Success: JSON dengan jobs array dan total
- Error: JSON dengan error message (status 500)

---

## 🔄 Data Flow

1. **User Input** → SearchBar component
2. **Debounce 500ms** → Trigger onChange
3. **useJobs Hook** → handleSearchChange → Update search state
4. **useEffect** → fetchJobs triggered
5. **job.service** → getJobs() → Fetch ke `/api/jobs`
6. **Backend** → Fetch ke dummyjson.com → Return data
7. **useJobs Hook** → Update jobs state
8. **App Component** → Render JobList dengan jobs baru
9. **Pagination** → User click page → handlePageChange → fetchJobs lagi

---

## ⚡ Performance Optimizations

- **React.memo** - JobCard & Pagination untuk prevent re-render
- **useCallback** - Semua event handlers
- **useMemo** - jobList di App.jsx
- **React.lazy** - Lazy load JobCard component
- **Debounce** - Search input 500ms
- **Suspense** - Loading fallback untuk lazy components

