import { useEffect, useState } from 'react';
import axios from 'axios';
import { DataGrid } from '@mui/x-data-grid';
import { AppBar, Toolbar, Typography, TextField, Button, Stack, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import './App.css';

// 🔹 Oma Firebase Realtime Database -osoitteesi
const FIREBASE_URL = 'https://bookstore-edcb1-default-rtdb.europe-west1.firebasedatabase.app/books.json';

function App() {
  const [books, setBooks] = useState([]);
  const [book, setBook] = useState({ title: '', author: '', year: '', isbn: '', price: '' });

  // 🔹 Hae kirjat Firebase:stä
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const response = await axios.get(FIREBASE_URL);
    if (response.data) {
      const bookArray = Object.keys(response.data).map(id => ({
        id,
        ...response.data[id],
      }));
      setBooks(bookArray);
    } else {
      setBooks([]);
    }
  };

  // 🔹 Lisää kirja
  const addBook = async () => {
    await axios.post(FIREBASE_URL, book);
    setBook({ title: '', author: '', year: '', isbn: '', price: '' });
    fetchBooks();
  };

  // 🔹 Poista kirja (korjattu osoite!)
  const deleteBook = async (id) => {
    await axios.delete(`https://bookstore-edcb1-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`);
    fetchBooks();
  };

  const columns = [
    { field: 'title', headerName: 'Title', width: 200 },
    { field: 'author', headerName: 'Author', width: 150 },
    { field: 'year', headerName: 'Year', width: 100 },
    { field: 'isbn', headerName: 'ISBN', width: 150 },
    { field: 'price', headerName: 'Price (€)', width: 100 },
    {
      field: 'actions',
      headerName: 'Delete',
      sortable: false,
      renderCell: (params) => (
        <IconButton color="error" onClick={() => deleteBook(params.row.id)}>
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  const inputChanged = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Bookstore</Typography>
        </Toolbar>
      </AppBar>

      <Stack direction="row" spacing={2} mt={2} justifyContent="center">
        <TextField label="Title" name="title" value={book.title} onChange={inputChanged} />
        <TextField label="Author" name="author" value={book.author} onChange={inputChanged} />
        <TextField label="Year" name="year" value={book.year} onChange={inputChanged} />
        <TextField label="ISBN" name="isbn" value={book.isbn} onChange={inputChanged} />
        <TextField label="Price" name="price" value={book.price} onChange={inputChanged} />
        <Button variant="contained" onClick={addBook}>Add</Button>
      </Stack>

      <div style={{ height: 400, width: '80%', margin: '30px auto' }}>
        <DataGrid
          rows={books}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5]}
          sortingOrder={['asc', 'desc']}
          disableSelectionOnClick
        />
      </div>
    </>
  );
}

export default App;
