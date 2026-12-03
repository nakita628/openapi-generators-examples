import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OpenFlowSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsHubList: t.procedure
    .output(
      v.partial(
        v.object({
          flows: v.array(
            v.object({
              id: v.number(),
              flow_id: v.number(),
              summary: v.string(),
              apps: v.array(v.string()),
              approved: v.boolean(),
              votes: v.number(),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsHubGetId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ flow: OpenFlowSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
