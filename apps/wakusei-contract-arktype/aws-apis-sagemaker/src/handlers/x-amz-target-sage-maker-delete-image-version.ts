import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDeleteImageVersion =
  os.postXAmzTargetSageMakerDeleteImageVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
