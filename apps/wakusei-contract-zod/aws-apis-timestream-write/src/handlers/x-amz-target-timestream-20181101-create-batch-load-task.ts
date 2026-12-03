import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTimestream20181101CreateBatchLoadTask =
  os.postXAmzTargetTimestream20181101CreateBatchLoadTask.handler(async ({ input }) => { throw new Error('Not implemented') })
