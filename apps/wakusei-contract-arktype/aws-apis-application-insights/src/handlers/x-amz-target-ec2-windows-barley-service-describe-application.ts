import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetEC2WindowsBarleyServiceDescribeApplication =
  os.postXAmzTargetEC2WindowsBarleyServiceDescribeApplication.handler(async ({ input }) => { throw new Error('Not implemented') })
