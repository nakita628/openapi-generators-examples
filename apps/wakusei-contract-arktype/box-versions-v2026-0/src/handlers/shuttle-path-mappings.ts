import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttlePathMappings = os.getShuttlePathMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postShuttlePathMappings = os.postShuttlePathMappings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShuttlePathMappingsShuttlePathMappingId =
  os.getShuttlePathMappingsShuttlePathMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShuttlePathMappingsShuttlePathMappingId =
  os.putShuttlePathMappingsShuttlePathMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShuttlePathMappingsShuttlePathMappingId =
  os.deleteShuttlePathMappingsShuttlePathMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
