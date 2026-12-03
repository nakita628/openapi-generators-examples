import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTimestream20181101CancelQuery =
  os.postXAmzTargetTimestream20181101CancelQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
