// src/components/RelationshipMatrix.jsx
import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  Divider
} from '@mui/material';

const RelationshipMatrix = ({ customerRequirements, technicalRequirements, relationships, setRelationships }) => {
  // Valores de relacionamento: 9 (forte), 3 (médio), 1 (fraco), 0 (nenhum)
  const relationshipValues = [
    { value: 0, label: '0', description: 'Nenhum' },
    { value: 1, label: '1', description: 'Fraco' },
    { value: 3, label: '3', description: 'Médio' },
    { value: 9, label: '9', description: 'Forte' }
  ];

  const handleRelationshipChange = (customerReqId, technicalReqId, value) => {
    // Verifica se já existe um relacionamento entre esses requisitos
    const existingIndex = relationships.findIndex(
      rel => rel.customerReqId === customerReqId && rel.technicalReqId === technicalReqId
    );

    if (existingIndex >= 0) {
      // Atualiza o relacionamento existente
      const updatedRelationships = [...relationships];
      updatedRelationships[existingIndex].value = value;
      setRelationships(updatedRelationships);
    } else {
      // Cria um novo relacionamento
      setRelationships([
        ...relationships,
        { id: Date.now(), customerReqId, technicalReqId, value }
      ]);
    }
  };

  const getRelationshipValue = (customerReqId, technicalReqId) => {
    const relationship = relationships.find(
      rel => rel.customerReqId === customerReqId && rel.technicalReqId === technicalReqId
    );
    return relationship ? relationship.value : 0;
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Matriz de Relacionamento
      </Typography>
      <Divider sx={{ mb: 2 }} />
      
      <Box sx={{ overflowX: 'auto' }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell></TableCell>
                {technicalRequirements.map(techReq => (
                  <TableCell key={techReq.id} align="center" sx={{ minWidth: 100 }}>
                    <Typography variant="body2" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                      {techReq.text}
                    </Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {customerRequirements.map(custReq => (
                <TableRow key={custReq.id}>
                  <TableCell component="th" scope="row" sx={{ fontWeight: 'bold' }}>
                    {custReq.text}
                  </TableCell>
                  {technicalRequirements.map(techReq => (
                    <TableCell key={techReq.id} align="center">
                      <Select
                        value={getRelationshipValue(custReq.id, techReq.id)}
                        onChange={(e) => handleRelationshipChange(custReq.id, techReq.id, e.target.value)}
                        size="small"
                        sx={{ minWidth: 60 }}
                      >
                        {relationshipValues.map(option => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle2" gutterBottom>Legenda:</Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {relationshipValues.map(option => (
            <Box key={option.value} sx={{ display: 'flex', alignItems: 'center' }}>
              <Typography variant="body2">{option.label} = {option.description}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Paper>
  );
};

export default RelationshipMatrix;