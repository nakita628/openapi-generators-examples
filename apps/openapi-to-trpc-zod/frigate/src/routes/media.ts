import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaSyncBodySchema } from '../components'

const t = initTRPC.create()

export const mediaRouter = t.router({
  postMediaSync: t.procedure
    .input(MediaSyncBodySchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaSyncCurrent: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMediaSyncStatusJobId: t.procedure
    .input(z.object({ job_id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
