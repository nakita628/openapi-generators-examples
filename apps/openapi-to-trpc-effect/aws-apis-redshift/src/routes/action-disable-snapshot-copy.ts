import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisableSnapshotCopyRouter = t.router({
  getActionDisableSnapshotCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ClusterIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DisableSnapshotCopy'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableSnapshotCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisableSnapshotCopy'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
