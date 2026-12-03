import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const WatermarkImageRouter = t.router({
  postWatermarkImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
