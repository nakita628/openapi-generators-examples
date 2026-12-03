import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShuttleSubjectMappings = os.getShuttleSubjectMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postShuttleSubjectMappings = os.postShuttleSubjectMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShuttleSubjectMappingsShuttleSubjectMappingId =
  os.getShuttleSubjectMappingsShuttleSubjectMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putShuttleSubjectMappingsShuttleSubjectMappingId =
  os.putShuttleSubjectMappingsShuttleSubjectMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteShuttleSubjectMappingsShuttleSubjectMappingId =
  os.deleteShuttleSubjectMappingsShuttleSubjectMappingId.handler(async ({ input }) => { throw new Error('Not implemented') })
