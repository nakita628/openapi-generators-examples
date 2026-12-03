import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReplications = os.getReplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReplications = os.postReplications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReplicationsReplicationID = os.getReplicationsReplicationID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteReplicationsReplicationID = os.deleteReplicationsReplicationID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchReplicationsReplicationID = os.patchReplicationsReplicationID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postReplicationsReplicationIDValidate =
  os.postReplicationsReplicationIDValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
