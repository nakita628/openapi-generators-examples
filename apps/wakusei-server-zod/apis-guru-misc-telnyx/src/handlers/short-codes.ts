import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, ShortCodeSchema } from '../components'

export const getShortCodes = os
  .route({
    method: 'GET',
    path: '/short_codes',
    tags: ['Short Codes'],
    summary: 'List short codes',
    successDescription: 'Successful response with a list of short codes.',
  })
  .input(
    z.object({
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
      'filter[messaging_profile_id]': z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(ShortCodeSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShortCodesId = os
  .route({
    method: 'GET',
    path: '/short_codes/{id}',
    tags: ['Short Codes'],
    summary: 'Retrieve a short code',
    successDescription: 'Successful response with details about a short code.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: ShortCodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShortCodesId = os
  .route({
    method: 'PATCH',
    path: '/short_codes/{id}',
    tags: ['Short Codes'],
    summary: 'Update short code',
    description:
      'Update the settings for a specific short code. To unbind a short code from a profile, set the `messaging_profile_id` to `null` or an empty string.',
    successDescription: 'Successful response with details about a short code.',
  })
  .input(
    z.object({
      id: z.uuid(),
      messaging_profile_id: z
        .string()
        .meta({ description: 'Unique identifier for a messaging profile.' }),
    }),
  )
  .output(z.object({ data: ShortCodeSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
