import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserRecordSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure.output(z.array(UserRecordSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
