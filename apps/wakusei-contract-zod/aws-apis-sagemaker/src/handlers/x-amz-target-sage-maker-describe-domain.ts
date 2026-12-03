import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSageMakerDescribeDomain =
  os.postXAmzTargetSageMakerDescribeDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
