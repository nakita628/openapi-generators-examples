import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeStackInstanceRouter = t.router({
  getActionDescribeStackInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
          StackInstanceAccount: Schema.String.check(Schema.isPattern(/^[0-9]{12}$/)),
          StackInstanceRegion: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9-]{1,128}$/)),
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('DescribeStackInstance'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeStackInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeStackInstance'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
