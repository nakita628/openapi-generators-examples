import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDescribePipelineExecution =
  os.postXAmzTargetSageMakerDescribePipelineExecution.handler(async ({ input }) => { throw new Error('Not implemented') })
