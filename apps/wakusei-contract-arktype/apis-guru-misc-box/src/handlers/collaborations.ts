import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollaborations = os.getCollaborations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollaborations = os.postCollaborations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollaborationsCollaborationId = os.getCollaborationsCollaborationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCollaborationsCollaborationId = os.putCollaborationsCollaborationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollaborationsCollaborationId = os.deleteCollaborationsCollaborationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
