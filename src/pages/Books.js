import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  Grid,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Card,
  CardContent
} from '@mui/material';
import {
  Add as AddIcon,
  MenuBook as BookIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Clear as ClearIcon,
  Refresh as RefreshIcon,
  SentimentDissatisfied as EmptyIcon,
  LibraryBooks as LibraryIcon
} from '@mui/icons-material';
import { bookService } from '../services/bookService';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/common/Navbar';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    year: '',
    status: 'Reading'
  });

  // Fetch books on component mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      console.log('📚 Fetching books from database...');
      const response = await bookService.getAllBooks();
      console.log('✅ Books received:', response.data);
      setBooks(response.data || []);
    } catch (error) {
      console.error('❌ Error fetching books:', error);
      setBooks([]);
      toast.error('Failed to load books. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchBooks();
      return;
    }
    
    try {
      const response = await bookService.searchBooks(searchQuery);
      setBooks(response.data);
    } catch (error) {
      toast.error('Search failed');
    }
  };

  const handleOpenDialog = (book = null) => {
    if (book) {
      setSelectedBook(book);
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || '',
        year: book.year || '',
        status: book.status || 'Reading'
      });
    } else {
      setSelectedBook(null);
      setFormData({
        title: '',
        author: '',
        genre: '',
        year: '',
        status: 'Reading'
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedBook(null);
  };

  const handleSubmit = async () => {
    if (!formData.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!formData.author.trim()) {
      toast.error('Author is required');
      return;
    }

    try {
      if (selectedBook) {
        await bookService.updateBook(selectedBook.id, formData);
        toast.success('✅ Book updated successfully!');
      } else {
        const bookData = {
          ...formData,
          year: formData.year ? parseInt(formData.year) : null
        };
        await bookService.addBook(bookData);
        toast.success('📚 Book added successfully!');
      }
      
      await fetchBooks();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving book:', error);
      toast.error(selectedBook ? 'Update failed' : 'Failed to add book');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(id);
        toast.success('Book deleted successfully');
        fetchBooks();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'reading': return 'primary';
      case 'completed': return 'success';
      case 'wishlist': return 'warning';
      default: return 'default';
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh" flexDirection="column">
          <CircularProgress size={60} />
          <Typography variant="h6" sx={{ mt: 3, color: '#666' }}>
            Loading your book library...
          </Typography>
        </Box>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box display="flex" alignItems="center" mb={2}>
            <LibraryIcon sx={{ fontSize: 40, color: '#667eea', mr: 2 }} />
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#333' }}>
                My Book Library
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {books.length === 0 
                  ? "Start building your personal collection" 
                  : `${books.length} book${books.length !== 1 ? 's' : ''} in your collection`}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Stats Card */}
        <Card sx={{ mb: 4, borderRadius: 3, boxShadow: 3 }}>
          <CardContent>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                  {books.length === 0 ? "Empty Library" : "Library Overview"}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {books.length === 0 
                    ? "Your database is currently empty. Add your first book to get started!"
                    : "Your books are stored securely in the database."}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box display="flex" justifyContent="flex-end" gap={2}>
                  <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={fetchBooks}
                    sx={{ borderRadius: 2 }}
                  >
                    Refresh
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpenDialog()}
                    sx={{
                      borderRadius: 2,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontWeight: 600
                    }}
                  >
                    Add New Book
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Empty State */}
        {books.length === 0 ? (
          <Paper 
            elevation={3}
            sx={{ 
              p: { xs: 4, md: 8 },
              textAlign: 'center',
              borderRadius: 4,
              background: 'linear-gradient(135deg, #f8f9ff 0%, #f3e5f5 100%)',
              border: '2px dashed #667eea'
            }}
          >
            <EmptyIcon sx={{ fontSize: 100, color: '#bdbdbd', mb: 3, opacity: 0.7 }} />
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#333' }}>
              📚 Your Library is Empty
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 600, mx: 'auto', fontSize: '1.1rem' }}>
              No books found in your database. Add your first book to start building your collection!
            </Typography>
            
            <Button
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                px: 6,
                py: 2,
                borderRadius: 3,
                fontSize: '1.1rem',
                fontWeight: 600,
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 25px rgba(102, 126, 234, 0.4)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              ✨ Add Your First Book
            </Button>
          </Paper>
        ) : (
          // Books Table
          <>
            <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
              <strong>Database Connected!</strong> Showing {books.length} book{books.length !== 1 ? 's' : ''} from your database.
            </Alert>
            
            <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <Table>
                <TableHead sx={{ bgcolor: '#667eea' }}>
                  <TableRow>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>Title</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>Author</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>Genre</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>Year</TableCell>
                    <TableCell sx={{ color: 'white', fontWeight: 700 }}>Status</TableCell>
                    <TableCell align="right" sx={{ color: 'white', fontWeight: 700 }}>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {books.map((book) => (
                    <TableRow 
                      key={book.id}
                      hover
                      sx={{ 
                        '&:hover': { bgcolor: '#f8f9ff' }
                      }}
                    >
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          <BookIcon sx={{ mr: 1, color: '#667eea', fontSize: 20 }} />
                          <Typography fontWeight={600}>
                            {book.title}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{book.author}</TableCell>
                      <TableCell>
                        <Chip 
                          label={book.genre || 'Not specified'} 
                          size="small" 
                          variant="outlined"
                          sx={{ 
                            borderColor: '#764ba2',
                            color: '#764ba2'
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={book.year || 'Unknown'} 
                          size="small" 
                          variant="outlined"
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={book.status}
                          color={getStatusColor(book.status)}
                          size="small"
                          sx={{ fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          onClick={() => handleOpenDialog(book)}
                          sx={{ color: '#667eea' }}
                          title="Edit book"
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDelete(book.id)}
                          sx={{ color: '#ff4757' }}
                          title="Delete book"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}

        {/* Add/Edit Book Dialog */}
        <Dialog 
          open={openDialog} 
          onClose={handleCloseDialog} 
          maxWidth="sm" 
          fullWidth
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle sx={{ bgcolor: '#667eea', color: 'white' }}>
            <Box display="flex" alignItems="center">
              <AddIcon sx={{ mr: 1 }} />
              {selectedBook ? 'Edit Book' : 'Add New Book'}
            </Box>
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <Box sx={{ pt: 1 }}>
              <TextField
                fullWidth
                label="Book Title *"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                margin="normal"
                required
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <TextField
                fullWidth
                label="Author *"
                value={formData.author}
                onChange={(e) => setFormData({...formData, author: e.target.value})}
                margin="normal"
                required
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <TextField
                fullWidth
                label="Genre"
                value={formData.genre}
                onChange={(e) => setFormData({...formData, genre: e.target.value})}
                margin="normal"
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <TextField
                fullWidth
                label="Publication Year"
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({...formData, year: e.target.value})}
                margin="normal"
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
              <TextField
                fullWidth
                select
                label="Reading Status *"
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                margin="normal"
                required
                SelectProps={{
                  native: true
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              >
                <option value="Reading">📖 Currently Reading</option>
                <option value="Completed">✅ Completed</option>
                <option value="Wishlist">⭐ Wishlist</option>
              </TextField>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, pt: 2 }}>
            <Button 
              onClick={handleCloseDialog} 
              sx={{ borderRadius: 2 }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              sx={{ 
                borderRadius: 2,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 600
              }}
            >
              {selectedBook ? 'Update' : 'Add Book'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
};

export default Books;