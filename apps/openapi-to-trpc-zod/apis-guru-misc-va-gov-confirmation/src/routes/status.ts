import { initTRPC, TRPCError } from '@trpc/server'
import { VeteranStatusConfirmationSchema, VeteranStatusRequestSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  postStatus: t.procedure
    .input(VeteranStatusRequestSchema)
    .output(VeteranStatusConfirmationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
