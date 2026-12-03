import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExports = os.getExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsBatch = os.postExportsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportsExportId = os.getExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsDelete = os.postExportsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExportsReassign = os.postExportsReassign.handler(async ({ input }) => { throw new Error('Not implemented') })
