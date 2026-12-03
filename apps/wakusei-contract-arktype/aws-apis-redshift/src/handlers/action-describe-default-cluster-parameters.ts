import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDefaultClusterParameters =
  os.getActionDescribeDefaultClusterParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDefaultClusterParameters =
  os.postActionDescribeDefaultClusterParameters.handler(async ({ input }) => { throw new Error('Not implemented') })
