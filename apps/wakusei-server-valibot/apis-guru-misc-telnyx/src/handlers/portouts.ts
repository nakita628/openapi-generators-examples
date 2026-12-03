import { os } from '@orpc/server'
import * as v from 'valibot'
import { MetadataSchema, PortoutCommentSchema, PortoutDetailsSchema } from '../components'

export const getPortouts = os
  .route({
    method: 'GET',
    path: '/portouts',
    tags: ['Number Portout'],
    summary: 'Retrieve a list of portout requests',
    description: 'Returns the portout requests according to filters',
    successDescription: 'Portout Response',
  })
  .input(
    v.object({
      'filter[carrier_name]': v.optional(v.string()),
      'filter[spid]': v.optional(v.string()),
      'filter[status]': v.optional(
        v.picklist(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled']),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortoutDetailsSchema), meta: MetadataSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortoutsId = os
  .route({
    method: 'GET',
    path: '/portouts/{id}',
    tags: ['Number Portout'],
    summary: 'Retrieve a portout request',
    description: 'Returns the portout request based on the ID provided',
    successDescription: 'Portout Response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortoutDetailsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortoutsIdComments = os
  .route({
    method: 'GET',
    path: '/portouts/{id}/comments',
    tags: ['Number Portout'],
    summary: 'List all comments for a portout request',
    description: 'Returns a list of comments for a portout request.',
    successDescription: 'Portout Comments',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortoutCommentSchema), meta: MetadataSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortoutsIdComments = os
  .route({
    method: 'POST',
    path: '/portouts/{id}/comments',
    tags: ['Number Portout'],
    summary: 'Create a comment on a portout request',
    description: 'Creates a comment on a portout request.',
    successStatus: 201,
    successDescription: 'Portout Comment Response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      body: v.optional(
        v.pipe(v.string(), v.description('Comment to post on this portout request')),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortoutCommentSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPortoutsIdStatus = os
  .route({
    method: 'PATCH',
    path: '/portouts/{id}/{status}',
    tags: ['Number Portout'],
    summary: 'Update Status',
    description: 'Authorize or reject portout request',
    successDescription: 'Portout Response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      status: v.picklist(['authorized', 'rejected']),
    }),
  )
  .output(v.partial(v.object({ data: PortoutDetailsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
