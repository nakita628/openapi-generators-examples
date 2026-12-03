import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AboutSchema } from '../components'

const t = initTRPC.create()

export const aboutRouter = t.router({
  getAbout: t.procedure
    .input(v.partial(v.object({ outputFormat: v.string() })))
    .output(AboutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
