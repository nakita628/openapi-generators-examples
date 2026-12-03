import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VideoSchema } from '../components'

const t = initTRPC.create()

export const uploadRouter = t.router({
  postUpload: t.procedure
    .input(z.object({ token: z.string() }))
    .output(VideoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
