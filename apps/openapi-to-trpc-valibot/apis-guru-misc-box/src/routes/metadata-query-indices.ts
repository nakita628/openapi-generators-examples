import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetadataQueryIndicesSchema } from '../components'

const t = initTRPC.create()

export const metadataQueryIndicesRouter = t.router({
  getMetadataQueryIndices: t.procedure
    .input(v.object({ scope: v.picklist(['global', 'enterprise']), template_key: v.string() }))
    .output(MetadataQueryIndicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
