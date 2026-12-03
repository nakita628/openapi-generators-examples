import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeClusterTracks = os.getActionDescribeClusterTracks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeClusterTracks = os.postActionDescribeClusterTracks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
