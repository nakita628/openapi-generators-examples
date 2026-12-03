import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler =
  os.postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceScheduler.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
