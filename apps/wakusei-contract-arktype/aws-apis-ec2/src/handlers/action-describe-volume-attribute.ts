import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVolumeAttribute = os.getActionDescribeVolumeAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDescribeVolumeAttribute = os.postActionDescribeVolumeAttribute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
