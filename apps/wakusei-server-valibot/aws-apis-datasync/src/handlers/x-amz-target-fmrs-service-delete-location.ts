import { os } from '@orpc/server'
import { DeleteLocationRequestSchema, DeleteLocationResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceDeleteLocation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DeleteLocation',
    description: 'Deletes the configuration of a location used by DataSync. ',
    successDescription: 'Success',
  })
  .input(DeleteLocationRequestSchema)
  .output(DeleteLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
