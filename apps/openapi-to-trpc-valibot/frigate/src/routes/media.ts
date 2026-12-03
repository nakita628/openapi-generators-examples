import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaSyncBodySchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMediaSync: t.procedure
    .input(MediaSyncBodySchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaSyncCurrent: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaSyncStatusJobId: t.procedure
    .input(v.object({ job_id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
