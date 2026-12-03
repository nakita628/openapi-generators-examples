import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetOvertureServiceDescribeVirtualInterfaces =
  os.postXAmzTargetOvertureServiceDescribeVirtualInterfaces.handler(async ({ input }) => { throw new Error('Not implemented') })
