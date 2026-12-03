import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDescribeHyperParameterTuningJob =
  os.postXAmzTargetSageMakerDescribeHyperParameterTuningJob.handler(async ({ input }) => { throw new Error('Not implemented') })
