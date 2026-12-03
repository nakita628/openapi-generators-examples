import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig =
  os.postXAmzTargetSageMakerCreateNotebookInstanceLifecycleConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
