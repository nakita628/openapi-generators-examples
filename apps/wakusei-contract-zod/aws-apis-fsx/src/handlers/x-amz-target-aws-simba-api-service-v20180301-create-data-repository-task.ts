import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTask =
  os.postXAmzTargetAWSSimbaAPIServiceV20180301CreateDataRepositoryTask.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
