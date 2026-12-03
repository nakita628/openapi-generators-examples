import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postExports = os.postExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExports = os.putExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getExportsExportId = os.getExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putExportsExportId = os.putExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExportsExportId = os.deleteExportsExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
