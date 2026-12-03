import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHubCollaborations = os.getHubCollaborations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHubCollaborations = os.postHubCollaborations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHubCollaborationsHubCollaborationId =
  os.getHubCollaborationsHubCollaborationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putHubCollaborationsHubCollaborationId =
  os.putHubCollaborationsHubCollaborationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHubCollaborationsHubCollaborationId =
  os.deleteHubCollaborationsHubCollaborationId.handler(async ({ input }) => { throw new Error('Not implemented') })
