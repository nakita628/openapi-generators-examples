import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  TypesIdSchema,
} from '../components'

const t = initTRPC.create()

export const updateByQueryRouter = t.router({
  postUpdateByQueryTaskIdRethrottle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ task_id: TypesIdSchema, requests_per_second: Schema.Number }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodes: Schema.Record(
            Schema.String,
            GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
