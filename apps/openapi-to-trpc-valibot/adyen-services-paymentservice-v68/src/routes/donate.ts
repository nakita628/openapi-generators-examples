import { initTRPC, TRPCError } from '@trpc/server'
import { DonationRequestSchema, ModificationResultSchema } from '../components'

const t = initTRPC.create()

export const donateRouter = t.router({
  postDonate: t.procedure
    .input(DonationRequestSchema)
    .output(ModificationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
