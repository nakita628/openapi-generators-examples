import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreativeWritableSchema,
  CrvIdSchema,
  FromAttributeSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

export const postCreatives = os
  .route({
    method: 'POST',
    path: '/creatives',
    tags: ['Creatives'],
    summary: 'Create',
    description: 'Creates a new creative with the provided properties',
    successDescription: 'Creative created successfully',
  })
  .input(CreativeWritableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreativesCrvId = os
  .route({
    method: 'GET',
    path: '/creatives/{crv_id}',
    tags: ['Creatives'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing creative. You need only supply the unique creative identifier that was returned upon creative creation.',
    successDescription: 'Returns a creative object',
  })
  .input(z.object({ crv_id: CrvIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCreativesCrvId = os
  .route({
    method: 'PATCH',
    path: '/creatives/{crv_id}',
    tags: ['Creatives'],
    summary: 'Update',
    description:
      'Update the details of an existing creative. You need only supply the unique identifier that was returned upon creative creation.',
    successDescription: 'Returns a creative object',
  })
  .input(
    z.object({
      crv_id: CrvIdSchema,
      from: FromAttributeSchema.exactOptional(),
      description: ResourceDescriptionSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
