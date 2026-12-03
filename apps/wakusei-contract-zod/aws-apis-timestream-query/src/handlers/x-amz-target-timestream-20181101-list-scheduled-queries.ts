import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTimestream20181101ListScheduledQueries =
  os.postXAmzTargetTimestream20181101ListScheduledQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
