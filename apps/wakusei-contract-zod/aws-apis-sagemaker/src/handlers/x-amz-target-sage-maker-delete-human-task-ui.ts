import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDeleteHumanTaskUi =
  os.postXAmzTargetSageMakerDeleteHumanTaskUi.handler(async ({ input }) => { throw new Error('Not implemented') })
