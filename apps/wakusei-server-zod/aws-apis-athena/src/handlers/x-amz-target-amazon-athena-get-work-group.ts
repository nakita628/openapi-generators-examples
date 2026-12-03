import { os } from '@orpc/server'
import { GetWorkGroupInputSchema, GetWorkGroupOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetWorkGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetWorkGroup',
    description: 'Returns information about the workgroup with the specified name.',
    successDescription: 'Success',
  })
  .input(GetWorkGroupInputSchema)
  .output(GetWorkGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
