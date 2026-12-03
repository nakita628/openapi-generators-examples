import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(GetSegmentResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSegmentsId = os
  .route({
    method: 'DELETE',
    path: '/segments/{id}',
    tags: ['Segments'],
    summary: 'Remove an existing segment',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      name: v.pipe(v.string(), v.description('The name of the segment.')),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ListContactsResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
