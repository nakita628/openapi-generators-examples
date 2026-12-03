import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listUsers'), v.description('The id of the action')),
        data: v.array(ValidatedUserSchema),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
