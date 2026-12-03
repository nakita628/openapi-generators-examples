import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[carrier_name]': z.string().exactOptional(),
      'filter[spid]': z.string().exactOptional(),
      'filter[status]': z
        .enum(['pending', 'authorized', 'ported', 'rejected', 'rejected-pending', 'canceled'])
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PortoutDetailsSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: PortoutDetailsSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      data: z.array(PortoutCommentSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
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
    z.object({
      id: z.uuid(),
      body: z
        .string()
        .meta({ description: 'Comment to post on this portout request' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PortoutCommentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid(), status: z.enum(['authorized', 'rejected']) }))
  .output(z.object({ data: PortoutDetailsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
