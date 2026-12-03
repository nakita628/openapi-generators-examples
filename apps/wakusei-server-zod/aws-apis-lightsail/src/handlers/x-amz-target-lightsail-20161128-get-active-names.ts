import { os } from '@orpc/server'
import { GetActiveNamesRequestSchema, GetActiveNamesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetActiveNames = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetActiveNames',
    description: 'Returns the names of all active (not deleted) resources.',
    successDescription: 'Success',
  })
  .input(GetActiveNamesRequestSchema)
  .output(GetActiveNamesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
