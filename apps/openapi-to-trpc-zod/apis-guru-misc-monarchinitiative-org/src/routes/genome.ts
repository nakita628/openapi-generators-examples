import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SequenceFeatureSchema } from '../components'

const t = initTRPC.create()

export const genomeRouter = t.router({
  getGenomeFeaturesWithinBuildReferenceBeginEnd: t.procedure
    .input(
      z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }),
    )
    .output(z.array(SequenceFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
