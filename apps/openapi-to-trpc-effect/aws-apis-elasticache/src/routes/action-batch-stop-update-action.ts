import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchStopUpdateActionRouter = t.router({
  getActionBatchStopUpdateAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ReplicationGroupIds: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMaxLength(20)),
          ),
          CacheClusterIds: Schema.optionalKey(
            Schema.Array(StringSchema).check(Schema.isMaxLength(20)),
          ),
          ServiceUpdateName: Schema.String,
          Action: Schema.Literal('BatchStopUpdateAction'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchStopUpdateAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('BatchStopUpdateAction'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
