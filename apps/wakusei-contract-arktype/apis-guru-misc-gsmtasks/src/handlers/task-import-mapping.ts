import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskImportMapping = os.getTaskImportMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTaskImportMapping = os.postTaskImportMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskImportMappingId = os.getTaskImportMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
