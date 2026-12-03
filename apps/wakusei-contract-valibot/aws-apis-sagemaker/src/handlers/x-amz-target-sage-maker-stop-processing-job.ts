import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerStopProcessingJob =
  os.postXAmzTargetSageMakerStopProcessingJob.handler(async ({ input }) => { throw new Error('Not implemented') })
