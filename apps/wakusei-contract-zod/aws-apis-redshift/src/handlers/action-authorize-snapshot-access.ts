import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAuthorizeSnapshotAccess = os.getActionAuthorizeSnapshotAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAuthorizeSnapshotAccess = os.postActionAuthorizeSnapshotAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
