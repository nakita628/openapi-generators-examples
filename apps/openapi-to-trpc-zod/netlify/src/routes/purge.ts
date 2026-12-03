import { initTRPC, TRPCError } from '@trpc/server'
import { PurgeSchema } from '../components'

const t = initTRPC.create()

export const purgeRouter = t.router({
  postPurge: t.procedure.input(PurgeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
