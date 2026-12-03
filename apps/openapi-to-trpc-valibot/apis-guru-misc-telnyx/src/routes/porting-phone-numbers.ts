import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActivationStatusSchema,
  PaginationMetaSchema,
  PhoneNumberSchema,
  PortabilityStatusSchema,
} from '../components'

const t = initTRPC.create()

export const portingPhoneNumbersRouter = t.router({
  getPortingPhoneNumbers: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
