import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImportsImportId = os.getImportsImportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImportsImportId = os.deleteImportsImportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImports = os.postImports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putImports = os.putImports.handler(async ({ input }) => { throw new Error('Not implemented') })
