import { os } from '@orpc/server'
import {
  AssociateEntityToThingRequestSchema,
  AssociateEntityToThingResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceAssociateEntityToThing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.AssociateEntityToThing',
    description:
      "<p>Associates a device with a concrete thing that is in the user's registry.</p> <p>A thing can be associated with only one device at a time. If you associate a thing with a new device id, its previous association will be removed.</p>",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(AssociateEntityToThingRequestSchema)
  .output(AssociateEntityToThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
