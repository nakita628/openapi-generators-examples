import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

export const getPortingPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/porting_phone_numbers',
    tags: ['Porting Order'],
    summary: 'List all porting phone numbers',
    description: 'Returns a list of your porting phone numbers.',
    successDescription: 'Successful response',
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
      'filter[porting_order_id]': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'filter[phone_number]': v.optional(v.string()),
      'filter[activation_status]': v.optional(ActivationStatusSchema),
      'filter[portability_status]': v.optional(PortabilityStatusSchema),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PhoneNumberSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
