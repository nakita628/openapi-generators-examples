import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBCluster = os.getActionCreateDBCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateDBCluster = os.postActionCreateDBCluster.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
