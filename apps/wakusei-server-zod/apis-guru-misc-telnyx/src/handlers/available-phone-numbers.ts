import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'filter[phone_number][starts_with]': z.string().exactOptional(),
      'filter[phone_number][ends_with]': z.string().exactOptional(),
      'filter[phone_number][contains]': z.string().exactOptional(),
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
        .enum(['toll-free', 'national', 'mobile', 'local'])
        .meta({ examples: ['local'] })
        .exactOptional(),
      'filter[features]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency'])),
        )
        .meta({ examples: ['voice,sms'] })
        .exactOptional(),
      'filter[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [100] })
        .exactOptional(),
      'filter[best_effort]': z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
      'filter[quickship]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'filter[reservable]': z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
      'filter[exclude_held_numbers]': z
        .stringbool()
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(AvailablePhoneNumberSchema).exactOptional(),
      meta: AvailablePhoneNumbersMetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
