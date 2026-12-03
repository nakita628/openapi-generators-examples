import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getArchivesExport = os.getArchivesExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postArchivesImport = os.postArchivesImport.handler(async ({ input }) => { throw new Error('Not implemented') })
