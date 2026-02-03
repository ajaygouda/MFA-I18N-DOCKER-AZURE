import React from 'react';
import './table.scss'; // external CSS for styling

export default function Table({ columns, rows, onEdit, onDelete }) {
    return (
        <table className="custom-table">
            <thead>
                <tr>
                    {columns.map((column, index) => (
                        <th key={index}>{column}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {columns.map((col, colIndex) => (
                            <td key={colIndex}>
                                {col === "Edit" ? (
                                    <button className="edit-btn" onClick={() => onEdit(row)}>Edit</button>
                                ) : col === "Delete" ? (
                                    <button className="delete-btn" onClick={() => onDelete(row)}>Delete</button>
                                ) : (
                                    row[col.toLowerCase().replace(" ", "")]
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
