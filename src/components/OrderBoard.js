import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

const puestos = Array.from({ length: 17 }, (_, i) => `Puesto ${i + 1}`);

function OrderBoard() {
  const [orders, setOrders] = useState([]);
  const [columns, setColumns] = useState({ pendientes: [] });

  useEffect(() => {
    fetch('https://docs.google.com/spreadsheets/d/e/2PACX-1vTpV5Asw_-PKfwdo5Pl-DuuqQJGNMs5haCyoolmfmKH7ADrD_ePmhbxSaP6xKJkk9urTirmZ2yITpTA/pub?output=csv')
      .then(response => response.text())
      .then(data => {
        const lines = data.split('\n').slice(1); // Ignora la primera línea (encabezado)
        const parsedOrders = lines
           .map((line, index) => {
          const [id, descripcion, horas] = line.split(',');
        if (!id || !descripcion) return null; // Ignora líneas vacías o incompletas
          return {

id: id.trim() || `ORD${index}`,
            descripcion: descripcion.trim(),
            horas: parseFloat(horas?.trim()) || 0
          };

        setOrders(parsedOrders);
        setColumns({
          pendientes: parsedOrders,
          ...Object.fromEntries(puestos.map(p => [p, []]))
        });
      });
  }, []);

  const onDragEnd = result => {
    const { source, destination } = result;
    if (!destination) return;

    const sourceCol = columns[source.droppableId];
    const destCol = columns[destination.droppableId];
    const [movedItem] = sourceCol.splice(source.index, 1);
    destCol.splice(destination.index, 0, movedItem);

    setColumns({
      ...columns,
      [source.droppableId]: sourceCol,
      [destination.droppableId]: destCol
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {Object.entries(columns).map(([colId, items]) => (
          <Droppable droppableId={colId} key={colId}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{
                  margin: '10px',
                  padding: '10px',
                  width: '250px',
                  minHeight: '200px',
                  backgroundColor: '#f0f0f0',
                  border: '1px solid #ccc'
                }}
              >
                <h4>{colId}</h4>
                {items.map((item, index) => (
                  <Draggable key={item.id} draggableId={item.id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={{
                          userSelect: 'none',
                          padding: '10px',
                          margin: '0 0 8px 0',
                          backgroundColor: '#fff',
                          border: '1px solid #ddd',
                          ...provided.draggableProps.style
                        }}
                      >
                        <strong>{item.id}</strong><br />
                        {item.descripcion}<br />
                        <em>{item.horas} horas</em>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
}

export default OrderBoard;

