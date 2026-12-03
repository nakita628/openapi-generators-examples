import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBSnapshotAttribute = os.getActionModifyDBSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyDBSnapshotAttribute = os.postActionModifyDBSnapshotAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
