import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDynamoDB20120810RestoreTableToPointInTime =
  os.postXAmzTargetDynamoDB20120810RestoreTableToPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
