// src/components/CustomerRequirements.jsx
import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  List, 
  ListItem, 
  ListItemText, 
  IconButton,
  Paper,
  Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const CustomerRequirements = ({ requirements, setRequirements }) => {
  const [newRequirement, setNewRequirement] = useState('');
  const [editIndex, setEditIndex] = useState(-1);
  const [editText, setEditText] = useState('');

  const handleAddRequirement = () => {
    if (newRequirement.trim() !== '') {
      setRequirements([...requirements, { id: Date.now(), text: newRequirement, importance: 3 }]);
      setNewRequirement('');
    }
  };

  const handleDeleteRequirement = (index) => {
    const updatedRequirements = [...requirements];
    updatedRequirements.splice(index, 1);
    setRequirements(updatedRequirements);
  };

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditText(requirements[index].text);
  };

  const handleEditSave = () => {
    if (editText.trim() !== '') {
      const updatedRequirements = [...requirements];
      updatedRequirements[editIndex].text = editText;
      setRequirements(updatedRequirements);
      setEditIndex(-1);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Requisitos do Cliente (VOC - Voz do Cliente / WHATs)
      </Typography>
      <Divider sx={{ mb: 2 }} />
      
      <Box sx={{ display: 'flex', mb: 2 }}>
        <TextField
          fullWidth
          label="Novo requisito do cliente"
          variant="outlined"
          value={newRequirement}
          onChange={(e) => setNewRequirement(e.target.value)}
          size="small"
        />
        <Button 
          variant="contained" 
          onClick={handleAddRequirement} 
          sx={{ ml: 1 }}
        >
          Adicionar
        </Button>
      </Box>

      <List>
        {requirements.map((req, index) => (
          <ListItem 
            key={req.id} 
            secondaryAction={
              <Box>
                <IconButton edge="end" onClick={() => handleEditClick(index)}>
                  <EditIcon />
                </IconButton>
                <IconButton edge="end" onClick={() => handleDeleteRequirement(index)}>
                  <DeleteIcon />
                </IconButton>
              </Box>
            }
          >
            {editIndex === index ? (
              <Box sx={{ display: 'flex', width: '100%' }}>
                <TextField
                  fullWidth
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  size="small"
                />
                <Button onClick={handleEditSave} sx={{ ml: 1 }}>
                  Salvar
                </Button>
              </Box>
            ) : (
              <ListItemText primary={req.text} />
            )}
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default CustomerRequirements;