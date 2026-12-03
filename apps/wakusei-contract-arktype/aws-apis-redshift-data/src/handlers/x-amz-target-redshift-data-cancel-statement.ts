import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRedshiftDataCancelStatement =
  os.postXAmzTargetRedshiftDataCancelStatement.handler(async ({ input }) => { throw new Error('Not implemented') })
