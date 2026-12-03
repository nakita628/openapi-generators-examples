import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskImport = os.getTaskImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaskImport = os.postTaskImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskImportId = os.getTaskImportId.handler(async ({ input }) => { throw new Error('Not implemented') })
