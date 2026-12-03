import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeltaCommitResponseSchema,
  DeltaCommitSchema,
  DeltaGetCommitsResponseSchema,
  DeltaGetCommitsSchema,
} from '../components'

const t = initTRPC.create()

export const deltaRouter = t.router({
  getDeltaPreviewCommits: t.procedure
    .input(DeltaGetCommitsSchema)
    .output(DeltaGetCommitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeltaPreviewCommits: t.procedure
    .input(DeltaCommitSchema)
    .output(DeltaCommitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
