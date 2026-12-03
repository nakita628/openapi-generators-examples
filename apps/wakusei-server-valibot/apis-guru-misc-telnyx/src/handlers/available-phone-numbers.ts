import { os } from '@orpc/server'
import * as v from 'valibot'
import { AvailablePhoneNumberSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

export const getAvailablePhoneNumbers = os
  .route({
    method: 'GET',
    path: '/available_phone_numbers',
    tags: ['Number Search'],
    summary: 'List available phone numbers',
    successDescription: 'Successful response with a list of available phone numbers.',
  })
  .input(
    v.object({
      'filter[phone_number][starts_with]': v.optional(v.string()),
      'filter[phone_number][ends_with]': v.optional(v.string()),
      'filter[phone_number][contains]': v.optional(v.string()),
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
        v.pipe(
          v.picklist(['toll-free', 'national', 'mobile', 'local']),
          v.metadata({ examples: ['local'] }),
        ),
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
      'filter[best_effort]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      'filter[quickship]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'filter[reservable]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      'filter[exclude_held_numbers]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(AvailablePhoneNumberSchema),
        meta: AvailablePhoneNumbersMetadataSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
