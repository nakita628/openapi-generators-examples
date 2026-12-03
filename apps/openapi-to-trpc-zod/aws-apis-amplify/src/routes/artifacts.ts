import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetArtifactUrlResultSchema } from '../components'

const t = initTRPC.create()

export const artifactsRouter = t.router({
  getArtifactsArtifactId: t.procedure
    .input(
      z.object({
        artifactId: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255),
      }),
    )
    .output(GetArtifactUrlResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
