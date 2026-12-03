import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  NumberOrderPhoneNumberSchema,
  PaginationMetaSchema,
  UpdateRegulatoryRequirementSchema,
} from '../components'

const t = initTRPC.create()

export const numberOrderPhoneNumbersRouter = t.router({
  getNumberOrderPhoneNumbers: t.procedure
    .output(
      z.object({
        data: z.array(NumberOrderPhoneNumberSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(z.object({ number_order_phone_number_id: z.string() }))
    .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNumberOrderPhoneNumbersNumberOrderPhoneNumberId: t.procedure
    .input(
      z.object({
        number_order_phone_number_id: z.string(),
        regulatory_requirements: z.array(UpdateRegulatoryRequirementSchema).exactOptional(),
      }),
    )
    .output(z.object({ data: NumberOrderPhoneNumberSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
