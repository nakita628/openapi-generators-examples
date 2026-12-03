import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDynamoDB20120810ImportTable =
  os.postXAmzTargetDynamoDB20120810ImportTable.handler(async ({ input }) => { throw new Error('Not implemented') })
