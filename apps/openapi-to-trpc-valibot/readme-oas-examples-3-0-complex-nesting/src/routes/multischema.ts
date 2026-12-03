import { initTRPC, TRPCError } from '@trpc/server'
import { MultischemaOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const multischemaRouter = t.router({
  postMultischemaOfEverything: t.procedure
    .input(MultischemaOfEverythingSchema)
    .output(MultischemaOfEverythingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
