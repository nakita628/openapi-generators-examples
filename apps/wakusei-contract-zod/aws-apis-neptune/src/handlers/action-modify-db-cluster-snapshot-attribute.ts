import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBClusterSnapshotAttribute =
  os.getActionModifyDBClusterSnapshotAttribute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyDBClusterSnapshotAttribute =
  os.postActionModifyDBClusterSnapshotAttribute.handler(async ({ input }) => { throw new Error('Not implemented') })
