import React from 'react';
import { createRoot } from 'react-dom/client';
import { DataGrid } from '@mui/x-data-grid';
import styles from './grid.module.scss';

const columns = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Product', flex: 1 },
  { field: 'type', headerName: 'Type', flex: 1 },
];
const rows = [
  { id: 1, name: 'Widget A', type: 'Sensor' },
  { id: 2, name: 'Widget B', type: 'Relay' },
  { id: 3, name: 'Widget C', type: 'Driver' },
];

const v = new URLSearchParams(location.search).get('v') || 'default';

function App() {
  const common = { rows, columns, hideFooter: true, disableRowSelectionOnClick: true };
  let props = { className: styles.grid };
  if (v === 'hack') props = { className: `${styles.grid} ${styles.hackedGrid}` };
  if (v === 'after') props = { className: styles.grid, classes: { filler: styles.filler } };
  return (
    <div className={styles.panel}>
      <DataGrid {...common} {...props} />
    </div>
  );
}
createRoot(document.getElementById('root')).render(<App />);
