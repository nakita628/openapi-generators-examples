import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Example14Schema } from '../components'

const t = initTRPC.create()

export const supportedTimezonesRouter = t.router({
  getSupportedTimezones: t.procedure.output(v.array(Example14Schema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
