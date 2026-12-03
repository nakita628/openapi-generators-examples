import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerStopTrainingJob =
  os.postXAmzTargetSageMakerStopTrainingJob.handler(async ({ input }) => { throw new Error('Not implemented') })
