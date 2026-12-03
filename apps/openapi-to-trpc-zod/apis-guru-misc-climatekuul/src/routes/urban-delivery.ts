import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const urbanDeliveryRouter = t.router({
  postUrbanDelivery: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUrbanDeliveryConfirmCarbonOffset: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUrbanDeliveryConfirmPayment: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUrbanDeliveryConfirmPlanting: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUrbanDeliveryConfirmTransaction: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
