import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMandatesResponseSchema, MandateSchema } from '../components'

const t = initTRPC.create()

export const mandatesRouter = t.router({
  getMandates: t.procedure
    .input(
      v.partial(
        v.object({
          balanceAccountId: v.string(),
          paymentInstrumentId: v.string(),
          cursor: v.string(),
        }),
      ),
    )
    .output(ListMandatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMandatesMandateId: t.procedure
    .input(v.object({ mandateId: v.string() }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMandatesMandateId: t.procedure
    .input(
      v.object({
        mandateId: v.string(),
        paymentInstrumentId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the payment instrument linked to the mandate.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMandatesMandateIdCancel: t.procedure
    .input(v.object({ mandateId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
