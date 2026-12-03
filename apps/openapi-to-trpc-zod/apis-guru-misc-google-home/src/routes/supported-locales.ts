import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Example15Schema } from '../components'

const t = initTRPC.create()

export const supportedLocalesRouter = t.router({
  getSupportedLocales: t.procedure.output(z.array(Example15Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
