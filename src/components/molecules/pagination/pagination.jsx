import React from 'react'
import Button from '@/components/atoms/button/Button';``

const Pagination = ({table}) => {
  return (

    <div className="flex items-center justify-between m-4">
        <div>
            <Button style={`px-3 py-1 border rounded mr-2 ${!table.getCanPreviousPage() ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
                text="Previous"
            />

            <Button style={`px-3 py-1 border rounded ${!table.getCanNextPage() ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
                text="Next"
            />
        </div>

        <span className="text-sm">
            Page{" "}
            <strong>
                {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
            </strong>
        </span>

        <select
            className="ml-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm 
                    shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 
                    transition duration-200"
            value={table.getState().pagination.pageSize}
            onChange={(e) => {
            table.setPageSize(Number(e.target.value));
            }}
        >
            {[5, 10, 20, 50].map((size) => (
            <option key={size} value={size} className="text-gray-700">
                Show {size} rows
            </option>
            ))}
        </select>
    </div>
  )
}

export default Pagination