import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NumberOrderPhoneNumberSchema,
  PaginationMetaSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrderPhoneNumbersRouter = t.router({
  getNumberOrderPhoneNumbers: t.procedure
    .output(
      v.partial(
        v.object({ data: v.array(NumberOrderPhoneNumberSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(v.object({ number_order_phone_number_id: v.string() }))
    .output(v.partial(v.object({ data: NumberOrderPhoneNumberSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(
      v.object({
        number_order_phone_number_id: v.string(),
        regulatory_requirements: v.optional(v.array(UpdateRegulatoryRequirementSchema)),
      }),
    )
    .output(v.partial(v.object({ data: NumberOrderPhoneNumberSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
