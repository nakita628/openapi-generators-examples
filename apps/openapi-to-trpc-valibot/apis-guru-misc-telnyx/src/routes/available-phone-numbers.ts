import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AvailablePhoneNumberSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

const t = initTRPC.create()

export const availablePhoneNumbersRouter = t.router({
  getAvailablePhoneNumbers: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[phone_number][starts_with]': v.string(),
          'filter[phone_number][ends_with]': v.string(),
          'filter[phone_number][contains]': v.string(),
          'filter[locality]': v.string(),
          'filter[administrative_area]': v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
          'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          'filter[national_destination_code]': v.string(),
          'filter[rate_center]': v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
          'filter[number_type]': v.pipe(
            v.picklist(['toll-free', 'national', 'mobile', 'local']),
            v.metadata({ examples: ['local'] }),
          ),
          'filter[features]': v.pipe(
            v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
            v.metadata({ examples: ['voice,sms'] }),
          ),
          'filter[limit]': v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
          'filter[best_effort]': v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          'filter[quickship]': v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          'filter[reservable]': v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          'filter[exclude_held_numbers]': v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
