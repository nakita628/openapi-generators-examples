import { os } from '@orpc/server'
import { UpdateWorkGroupInputSchema, UpdateWorkGroupOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaUpdateWorkGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.UpdateWorkGroup',
    description:
      "Updates the workgroup with the specified name. The workgroup's name cannot be changed. Only <code>ConfigurationUpdates</code> can be specified.",
    successDescription: 'Success',
  })
  .input(UpdateWorkGroupInputSchema)
  .output(UpdateWorkGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
