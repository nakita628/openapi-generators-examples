import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AboutSchema } from '../components'

const t = initTRPC.create()

export const aboutRouter = t.router({
  getAbout: t.procedure
    .input(z.object({ outputFormat: z.string().exactOptional() }))
    .output(AboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
