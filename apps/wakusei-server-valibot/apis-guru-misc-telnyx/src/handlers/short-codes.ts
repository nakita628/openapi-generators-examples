import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      'filter[messaging_profile_id]': v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(ShortCodeSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShortCodesId = os
  .route({
    method: 'GET',
    path: '/short_codes/{id}',
    tags: ['Short Codes'],
    summary: 'Retrieve a short code',
    successDescription: 'Successful response with details about a short code.',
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
  .output(v.partial(v.object({ data: ShortCodeSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      messaging_profile_id: v.pipe(
        v.string(),
        v.description('Unique identifier for a messaging profile.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: ShortCodeSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
