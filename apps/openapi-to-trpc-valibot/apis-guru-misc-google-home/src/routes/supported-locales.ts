import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Example15Schema } from '../components'

const t = initTRPC.create()

export const supportedLocalesRouter = t.router({
  getSupportedLocales: t.procedure.output(v.array(Example15Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
