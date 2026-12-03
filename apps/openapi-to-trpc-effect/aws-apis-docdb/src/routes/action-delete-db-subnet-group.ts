import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteDBSubnetGroupRouter = t.router({
  getActionDeleteDBSubnetGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBSubnetGroupName: Schema.String,
          Action: Schema.Literal('DeleteDBSubnetGroup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSubnetGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteDBSubnetGroup'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
