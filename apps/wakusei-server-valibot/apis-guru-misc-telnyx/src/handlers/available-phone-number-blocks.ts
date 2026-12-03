import { os } from '@orpc/server'
import * as v from 'valibot'
import { AvailablePhoneNumberBlockSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

export const getAvailablePhoneNumberBlocks = os
  .route({
    method: 'GET',
    path: '/available_phone_number_blocks',
    tags: ['Number Search'],
    summary: 'List available phone number blocks',
    successDescription: 'Successful response with a list of available phone numbers blocks.',
  })
  .input(
    v.object({
      'filter[phone_number][starts_with]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['201'] })),
      ),
      'filter[phone_number][ends_with]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['8000'] })),
      ),
      'filter[phone_number][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['456'] })),
      ),
      'filter[locality]': v.optional(v.string()),
      'filter[administrative_area]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
      ),
      'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
      'filter[national_destination_code]': v.optional(v.string()),
      'filter[rate_center]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
      ),
      'filter[number_type]': v.optional(
        v.pipe(v.literal('toll-free'), v.metadata({ examples: ['toll-free'] })),
      ),
      'filter[features]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
          ),
          v.metadata({ examples: ['voice,sms'] }),
        ),
      ),
      'filter[minimum_block_size]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
      'filter[limit]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [100] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(AvailablePhoneNumberBlockSchema),
        meta: AvailablePhoneNumbersMetadataSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
