import React from 'react';
import { flexRender } from '@tanstack/react-table';

const TableHeader = ({table}) => {
  return (
    <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="py-3 px-4 text-left border-b border-gray-200"
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
    </thead>
  )
}

export default TableHeader
