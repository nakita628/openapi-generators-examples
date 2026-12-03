import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSIdentityStoreDescribeUser =
  os.postXAmzTargetAWSIdentityStoreDescribeUser.handler(async ({ input }) => { throw new Error('Not implemented') })
