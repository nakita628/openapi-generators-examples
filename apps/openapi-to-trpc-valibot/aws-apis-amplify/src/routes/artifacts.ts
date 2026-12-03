import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetArtifactUrlResultSchema } from '../components'

const t = initTRPC.create()

export const artifactsRouter = t.router({
  getArtifactsArtifactId: t.procedure
    .input(v.object({ artifactId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
    .output(GetArtifactUrlResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
