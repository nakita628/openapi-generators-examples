import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand =
  os.postXAmzTargetAmazonEC2ContainerServiceV20141113ExecuteCommand.handler(async ({ input }) => { throw new Error('Not implemented') })
