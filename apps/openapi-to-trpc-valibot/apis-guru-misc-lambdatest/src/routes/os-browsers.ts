import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OsBrowsersSchema } from '../components'

const t = initTRPC.create()

export const osBrowsersRouter = t.router({
  getOsBrowsers: t.procedure
    .input(v.partial(v.object({ os: v.string() })))
    .output(OsBrowsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
