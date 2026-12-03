import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResetSnapshotAttribute = os.getActionResetSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionResetSnapshotAttribute = os.postActionResetSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
