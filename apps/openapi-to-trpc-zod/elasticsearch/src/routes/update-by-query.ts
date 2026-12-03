import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const updateByQueryRouter = t.router({
  postUpdateByQueryTaskIdRethrottle: t.procedure
    .input(z.object({ task_id: TypesIdSchema, requests_per_second: z.number() }))
    .output(
      z.object({
        nodes: z.record(z.string(), GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
