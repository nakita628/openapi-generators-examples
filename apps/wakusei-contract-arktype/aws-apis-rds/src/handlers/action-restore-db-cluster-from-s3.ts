import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBClusterFromS3 = os.getActionRestoreDBClusterFromS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreDBClusterFromS3 = os.postActionRestoreDBClusterFromS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
