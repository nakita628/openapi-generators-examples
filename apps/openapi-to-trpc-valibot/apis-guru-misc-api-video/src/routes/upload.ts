import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VideoSchema } from '../components'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUpload: t.procedure
    .input(v.object({ token: v.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
