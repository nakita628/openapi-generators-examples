import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDynamoDB20120810UpdateGlobalTable =
  os.postXAmzTargetDynamoDB20120810UpdateGlobalTable.handler(async ({ input }) => { throw new Error('Not implemented') })
