import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse =
  os.postXAmzTargetAWSShield20160616DisableApplicationLayerAutomaticResponse.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
