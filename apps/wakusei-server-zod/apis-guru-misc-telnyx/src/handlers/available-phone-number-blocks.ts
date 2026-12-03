import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[phone_number][starts_with]': z
        .string()
        .meta({ examples: ['201'] })
        .exactOptional(),
      'filter[phone_number][ends_with]': z
        .string()
        .meta({ examples: ['8000'] })
        .exactOptional(),
      'filter[phone_number][contains]': z
        .string()
        .meta({ examples: ['456'] })
        .exactOptional(),
      'filter[locality]': z.string().exactOptional(),
      'filter[administrative_area]': z
        .string()
        .meta({ examples: ['IL'] })
        .exactOptional(),
      'filter[country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[national_destination_code]': z.string().exactOptional(),
      'filter[rate_center]': z
        .string()
        .meta({ examples: ['CHICAGO HEIGHTS'] })
        .exactOptional(),
      'filter[number_type]': z
        .literal('toll-free')
        .meta({ examples: ['toll-free'] })
        .exactOptional(),
      'filter[features]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency'])),
        )
        .meta({ examples: ['voice,sms'] })
        .exactOptional(),
      'filter[minimum_block_size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      'filter[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(AvailablePhoneNumberBlockSchema).exactOptional(),
      meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
