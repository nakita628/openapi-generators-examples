import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RetentionCheckSchema } from '../components'

const t = initTRPC.create()

export const retentionRouter = t.router({
  getRetentionUsersChecks: t.procedure.output(v.array(RetentionCheckSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
