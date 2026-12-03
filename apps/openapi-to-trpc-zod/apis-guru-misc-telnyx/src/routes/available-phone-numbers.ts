import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AvailablePhoneNumberSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

const t = initTRPC.create()

export const availablePhoneNumbersRouter = t.router({
  getAvailablePhoneNumbers: t.procedure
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
          .array(z.enum(['sms', 'mms', 'voice', 'fax', 'emergency']))
          .meta({ examples: ['voice,sms'] })
          .exactOptional(),
        'filter[limit]': z
          .int()
          .meta({ examples: [100] })
          .exactOptional(),
        'filter[best_effort]': z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        'filter[quickship]': z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[reservable]': z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        'filter[exclude_held_numbers]': z
          .boolean()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
