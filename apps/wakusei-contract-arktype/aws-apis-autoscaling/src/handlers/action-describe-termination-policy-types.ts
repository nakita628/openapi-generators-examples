import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTerminationPolicyTypes =
  os.getActionDescribeTerminationPolicyTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTerminationPolicyTypes =
  os.postActionDescribeTerminationPolicyTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
