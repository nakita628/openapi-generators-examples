import { initTRPC, TRPCError } from '@trpc/server'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const xCodeSamplesRouter = t.router({
  getXCodeSamples: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postXCodeSamples: t.procedure.input(TagSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
