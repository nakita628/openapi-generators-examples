import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const artifactRouter = t.router({
  postArtifactUpload: t.procedure.input(z.object({ mainArtifact: z.boolean() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
