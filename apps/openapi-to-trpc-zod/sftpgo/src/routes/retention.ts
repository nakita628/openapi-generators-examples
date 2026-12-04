import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RetentionCheckSchema } from '../components'

const t = initTRPC.create()

export const retentionRouter = t.router({
  getRetentionUsersChecks: t.procedure.output(z.array(RetentionCheckSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
