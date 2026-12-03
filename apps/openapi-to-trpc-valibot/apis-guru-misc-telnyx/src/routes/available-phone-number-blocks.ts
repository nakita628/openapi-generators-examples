import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AvailablePhoneNumberBlockSchema, AvailablePhoneNumbersMetadataSchema } from '../components'

const t = initTRPC.create()

export const availablePhoneNumberBlocksRouter = t.router({
  getAvailablePhoneNumberBlocks: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[phone_number][starts_with]': v.pipe(
            v.string(),
            v.metadata({ examples: ['201'] }),
          ),
          'filter[phone_number][ends_with]': v.pipe(v.string(), v.metadata({ examples: ['8000'] })),
          'filter[phone_number][contains]': v.pipe(v.string(), v.metadata({ examples: ['456'] })),
          'filter[locality]': v.string(),
          'filter[administrative_area]': v.pipe(v.string(), v.metadata({ examples: ['IL'] })),
          'filter[country_code]': v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          'filter[national_destination_code]': v.string(),
          'filter[rate_center]': v.pipe(v.string(), v.metadata({ examples: ['CHICAGO HEIGHTS'] })),
          'filter[number_type]': v.pipe(
            v.literal('toll-free'),
            v.metadata({ examples: ['toll-free'] }),
          ),
          'filter[features]': v.pipe(
            v.array(v.picklist(['sms', 'mms', 'voice', 'fax', 'emergency'])),
            v.metadata({ examples: ['voice,sms'] }),
          ),
          'filter[minimum_block_size]': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.metadata({ examples: [100] }),
          ),
          'filter[limit]': v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(AvailablePhoneNumberBlockSchema),
          meta: AvailablePhoneNumbersMetadataSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
