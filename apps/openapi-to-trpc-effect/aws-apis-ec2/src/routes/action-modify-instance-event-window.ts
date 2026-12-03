import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InstanceEventWindowTimeRangeRequestSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyInstanceEventWindowRouter = t.router({
  getActionModifyInstanceEventWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          Name: Schema.optionalKey(Schema.String),
          InstanceEventWindowId: Schema.String,
          TimeRange: Schema.optionalKey(Schema.Array(InstanceEventWindowTimeRangeRequestSchema)),
          CronExpression: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyInstanceEventWindow'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceEventWindow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyInstanceEventWindow'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
