import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeEnvironmentManagedActionsRouter = t.router({
  getActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EnvironmentName: Schema.optionalKey(Schema.String),
          EnvironmentId: Schema.optionalKey(Schema.String),
          Status: Schema.optionalKey(
            Schema.Literals(['Scheduled', 'Pending', 'Running', 'Unknown']),
          ),
          Action: Schema.Literal('DescribeEnvironmentManagedActions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEnvironmentManagedActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeEnvironmentManagedActions'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
