import React from 'react';
import { flexRender } from '@tanstack/react-table';

const TableBody = ({table}) => {
  return (
    <tbody className="text-gray-700">
        {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
            {row.getVisibleCells().map((cell) => (
                <td
                key={cell.id}
                className="py-3 px-4 border-b border-gray-200"
                >
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
            ))}
            </tr>
        ))}
    </tbody>
  )
}

export default TableBody
