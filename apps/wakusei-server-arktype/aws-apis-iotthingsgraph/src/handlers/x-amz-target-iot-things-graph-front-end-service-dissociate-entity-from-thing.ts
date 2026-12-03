import { os } from '@orpc/server'
import {
  DissociateEntityFromThingRequestSchema,
  DissociateEntityFromThingResponseSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceDissociateEntityFromThing = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.DissociateEntityFromThing',
    description:
      'Dissociates a device entity from a concrete thing. The action takes only the type of the entity that you need to dissociate because only one entity of a particular type can be associated with a thing.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(DissociateEntityFromThingRequestSchema)
  .output(DissociateEntityFromThingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
