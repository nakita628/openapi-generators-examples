import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonAthenaUpdatePreparedStatement =
  os.postXAmzTargetAmazonAthenaUpdatePreparedStatement.handler(async ({ input }) => { throw new Error('Not implemented') })
