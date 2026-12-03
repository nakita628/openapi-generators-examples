import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .output(
      z.object({
        action: z.literal('listUsers').meta({ description: 'The id of the action' }),
        data: z.array(ValidatedUserSchema),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
