import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Example14Schema } from '../components'

const t = initTRPC.create()

export const supportedTimezonesRouter = t.router({
  getSupportedTimezones: t.procedure.output(z.array(Example14Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
