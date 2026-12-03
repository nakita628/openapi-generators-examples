import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTablesTableIdRows = os.postTablesTableIdRows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesTableIdRowsRowId = os.getTablesTableIdRowsRowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTablesTableIdRowsRowId = os.putTablesTableIdRowsRowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTablesTableIdRowsRowId = os.deleteTablesTableIdRowsRowId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTablesTableIdRowsSearch = os.postTablesTableIdRowsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTables = os.postTables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTablesTableId = os.getTablesTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTablesTableId = os.putTablesTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTablesTableId = os.deleteTablesTableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTablesSearch = os.postTablesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
