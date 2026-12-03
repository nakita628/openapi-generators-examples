import { os } from '@orpc/server'
import * as v from 'valibot'
import { AvailableNumbersSchema, CountrySchema, ResponseSchema } from '../components'

export const postNumberBuy = os
  .route({
    method: 'POST',
    path: '/number/buy',
    summary: 'Buy a number',
    description: 'Request to purchase a specific inbound number.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberCancel = os
  .route({
    method: 'POST',
    path: '/number/cancel',
    summary: 'Cancel a number',
    description: 'Cancel your subscription for a specific inbound number.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumberSearch = os
  .route({
    method: 'GET',
    path: '/number/search',
    summary: 'Search available numbers',
    description: 'Retrieve inbound numbers that are available for the specified country.',
  })
  .input(
    v.object({
      country: CountrySchema,
      type: v.optional(v.picklist(['landline', 'mobile-lvn', 'landline-toll-free'])),
      pattern: v.optional(v.string()),
      search_pattern: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      features: v.optional(
        v.picklist(['SMS', 'VOICE', 'SMS,VOICE', 'MMS', 'SMS,MMS', 'VOICE,MMS', 'SMS,MMS,VOICE']),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      index: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(AvailableNumbersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNumberUpdate = os
  .route({
    method: 'POST',
    path: '/number/update',
    summary: 'Update a number',
    description: 'Change the behaviour of a number that you own.',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
