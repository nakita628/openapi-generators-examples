import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChangeRequests: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('listChangeRequests'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
