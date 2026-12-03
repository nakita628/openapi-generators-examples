import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OpenFlowSchema } from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsHubList: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.Number,
                flow_id: Schema.Number,
                summary: Schema.String,
                apps: Schema.Array(Schema.String),
                approved: Schema.Boolean,
                votes: Schema.Number,
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsHubGetId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ flow: Schema.optionalKey(OpenFlowSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
