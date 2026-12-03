import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataQueryIndicesSchema } from '../components'

const t = initTRPC.create()

export const metadataQueryIndicesRouter = t.router({
  getMetadataQueryIndices: t.procedure
    .input(z.object({ scope: z.enum(['global', 'enterprise']), template_key: z.string() }))
    .output(MetadataQueryIndicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
