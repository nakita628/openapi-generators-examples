import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DagWarningCollectionSchema } from '../components'

const t = initTRPC.create()

export const dagWarningsRouter = t.router({
  getDagWarnings: t.procedure
    .input(
      v.object({
        dag_id: v.optional(v.string()),
        warning_type: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        order_by: v.optional(v.string()),
      }),
    )
    .output(DagWarningCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
