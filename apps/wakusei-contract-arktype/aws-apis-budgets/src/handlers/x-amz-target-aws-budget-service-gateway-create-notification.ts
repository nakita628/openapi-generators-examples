import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSBudgetServiceGatewayCreateNotification =
  os.postXAmzTargetAWSBudgetServiceGatewayCreateNotification.handler(async ({ input }) => { throw new Error('Not implemented') })
