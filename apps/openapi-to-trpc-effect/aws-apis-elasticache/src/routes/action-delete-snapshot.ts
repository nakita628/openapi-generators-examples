import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteSnapshotRouter = t.router({
  getActionDeleteSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SnapshotName: Schema.String,
          Action: Schema.Literal('DeleteSnapshot'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSnapshot'),
          Version: Schema.Literal('2015-02-02'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
