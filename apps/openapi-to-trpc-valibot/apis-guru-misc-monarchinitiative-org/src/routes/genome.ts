import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SequenceFeatureSchema } from '../components'

const t = initTRPC.create()

export const genomeRouter = t.router({
  getGenomeFeaturesWithinBuildReferenceBeginEnd: t.procedure
    .input(
      v.object({ build: v.string(), reference: v.string(), begin: v.string(), end: v.string() }),
    )
    .output(v.array(SequenceFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
