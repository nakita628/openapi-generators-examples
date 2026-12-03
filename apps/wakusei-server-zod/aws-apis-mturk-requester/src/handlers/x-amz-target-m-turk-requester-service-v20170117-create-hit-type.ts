import { os } from '@orpc/server'
import { CreateHITTypeRequestSchema, CreateHITTypeResponseSchema } from '../components'

export const postXAmzTargetMTurkRequesterServiceV20170117CreateHITType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateHITType',
    description:
      ' The <code>CreateHITType</code> operation creates a new HIT type. This operation allows you to define a standard set of HIT properties to use when creating HITs. If you register a HIT type with values that match an existing HIT type, the HIT type ID of the existing type will be returned. ',
    successDescription: 'Success',
  })
  .input(CreateHITTypeRequestSchema)
  .output(CreateHITTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
