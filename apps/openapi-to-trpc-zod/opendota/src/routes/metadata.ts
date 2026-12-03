import { initTRPC, TRPCError } from '@trpc/server'
import { MetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadata: t.procedure.output(MetadataResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
