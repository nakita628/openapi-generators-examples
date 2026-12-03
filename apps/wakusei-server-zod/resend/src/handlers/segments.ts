import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateSegmentOptionsSchema,
  CreateSegmentResponseSuccessSchema,
  GetSegmentResponseSuccessSchema,
  ListContactsResponseSuccessSchema,
  ListSegmentsResponseSuccessSchema,
  RemoveSegmentResponseSuccessSchema,
  UpdateSegmentResponseSuccessSchema,
} from '../components'

export const getSegments = os
  .route({
    method: 'GET',
    path: '/segments',
    tags: ['Segments'],
    summary: 'Retrieve a list of segments',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListSegmentsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSegments = os
  .route({
    method: 'POST',
    path: '/segments',
    tags: ['Segments'],
    summary: 'Create a new segment',
    successStatus: 201,
  })
  .input(CreateSegmentOptionsSchema)
  .output(CreateSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsId = os
  .route({
    method: 'GET',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Retrieve a single segment',
  })
  .input(z.object({ id: z.string() }))
  .output(GetSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSegmentsId = os
  .route({
    method: 'DELETE',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Remove an existing segment',
  })
  .input(z.object({ id: z.string() }))
  .output(RemoveSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSegmentsId = os
  .route({
    method: 'PATCH',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Update an existing segment',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().meta({ description: 'The name of the segment.' }),
    }),
  )
  .output(UpdateSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSegmentsIdContacts = os
  .route({
    method: 'GET',
    path: '/segments/{id}/contacts',
    tags: ['Segments'],
    summary: 'Retrieve a list of contacts in a segment',
  })
  .input(
    z.object({
      id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListContactsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
