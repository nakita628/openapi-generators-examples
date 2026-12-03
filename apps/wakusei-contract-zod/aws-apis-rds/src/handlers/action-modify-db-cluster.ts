import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBCluster = os.getActionModifyDBCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyDBCluster = os.postActionModifyDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
