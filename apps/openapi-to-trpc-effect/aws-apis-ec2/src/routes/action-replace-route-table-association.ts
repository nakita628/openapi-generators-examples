import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionReplaceRouteTableAssociationRouter = t.router({
  getActionReplaceRouteTableAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AssociationId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          RouteTableId: Schema.String,
          Action: Schema.Literal('ReplaceRouteTableAssociation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReplaceRouteTableAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ReplaceRouteTableAssociation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
