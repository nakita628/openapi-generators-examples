import { os } from '@orpc/server'
import {
  GetOperationsForResourceRequestSchema,
  GetOperationsForResourceResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetOperationsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetOperationsForResource',
    description: 'Gets operations for a specific resource (e.g., an instance or a static IP).',
    successDescription: 'Success',
  })
  .input(GetOperationsForResourceRequestSchema)
  .output(GetOperationsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
