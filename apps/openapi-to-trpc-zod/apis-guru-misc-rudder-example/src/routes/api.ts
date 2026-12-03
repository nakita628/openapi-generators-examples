import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChangeRequests: t.procedure
    .output(
      z.object({
        action: z.literal('listChangeRequests').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
