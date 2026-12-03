import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMandatesResponseSchema, MandateSchema } from '../components'

const t = initTRPC.create()

export const mandatesRouter = t.router({
  getMandates: t.procedure
    .input(
      z.object({
        balanceAccountId: z.string().exactOptional(),
        paymentInstrumentId: z.string().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(ListMandatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMandatesMandateId: t.procedure
    .input(z.object({ mandateId: z.string() }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMandatesMandateId: t.procedure
    .input(
      z.object({
        mandateId: z.string(),
        paymentInstrumentId: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the payment instrument linked to the mandate.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMandatesMandateIdCancel: t.procedure
    .input(z.object({ mandateId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
