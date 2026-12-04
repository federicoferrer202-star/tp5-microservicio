import express from 'express';

const app = express();
const PORT = 3000;

const libros = [
  { id: 1, titulo: 'Cien años de soledad', stock: 5 },
  { id: 2, titulo: 'El Aleph', stock: 2 },
  { id: 3, titulo: 'Rayuela', stock: 0 }
];

app.get('/api/libros/:id', (req, res) => {
  const idBuscado = Number(req.params.id);
  const libro = libros.find((item) => item.id === idBuscado);

  if (!libro || libro.stock <= 0) {
    return res.status(404).json({
      error: 'Libro no encontrado o sin stock disponible'
    });
  }

  return res.status(200).json(libro);
});

app.listen(PORT, () => {
  console.log(`Microservicio de Catálogo escuchando en http://localhost:${PORT}`);
});