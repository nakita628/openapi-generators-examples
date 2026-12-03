import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const artifactRouter = t.router({
  postArtifactUpload: t.procedure.input(v.object({ mainArtifact: v.boolean() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
