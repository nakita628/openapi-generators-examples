import { os } from '@orpc/server'
import { CreateWorkGroupInputSchema, CreateWorkGroupOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaCreateWorkGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.CreateWorkGroup',
    description:
      'Creates a workgroup with the specified name. A workgroup can be an Apache Spark enabled workgroup or an Athena SQL workgroup.',
    successDescription: 'Success',
  })
  .input(CreateWorkGroupInputSchema)
  .output(CreateWorkGroupOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
