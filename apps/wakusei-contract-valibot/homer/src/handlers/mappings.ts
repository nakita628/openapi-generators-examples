import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMappings = os.getMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMappings = os.postMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMappingsMappingId = os.getMappingsMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMappingsMappingId = os.putMappingsMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMappingsMappingId = os.deleteMappingsMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMappingsFields = os.getMappingsFields.handler(async ({ input }) => { throw new Error('Not implemented') })
