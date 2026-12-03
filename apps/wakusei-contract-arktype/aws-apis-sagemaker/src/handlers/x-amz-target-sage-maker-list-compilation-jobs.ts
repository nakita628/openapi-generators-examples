import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerListCompilationJobs =
  os.postXAmzTargetSageMakerListCompilationJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
