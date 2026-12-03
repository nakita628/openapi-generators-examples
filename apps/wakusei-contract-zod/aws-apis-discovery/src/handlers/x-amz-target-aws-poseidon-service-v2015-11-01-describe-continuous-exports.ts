import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports =
  os.postXAmzTargetAWSPoseidonServiceV20151101DescribeContinuousExports.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
