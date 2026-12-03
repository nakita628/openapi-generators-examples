import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotAttributesRouter = t.router({
  getActionDescribeDBSnapshotAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSnapshotIdentifier: Schema.String,
          Action: Schema.Literal('DescribeDBSnapshotAttributes'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshotAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DescribeDBSnapshotAttributes'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
