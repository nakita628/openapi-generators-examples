import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeVolumes = os.getActionDescribeVolumes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeVolumes = os.postActionDescribeVolumes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
