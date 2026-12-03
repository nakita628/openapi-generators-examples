import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserRecordSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(v.array(UserRecordSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
