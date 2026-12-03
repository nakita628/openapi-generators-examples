import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeSecurityGroupReferences =
  os.getActionDescribeSecurityGroupReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeSecurityGroupReferences =
  os.postActionDescribeSecurityGroupReferences.handler(async ({ input }) => { throw new Error('Not implemented') })
