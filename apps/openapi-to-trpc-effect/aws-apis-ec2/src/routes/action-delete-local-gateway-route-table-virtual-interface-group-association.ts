import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociationRouter = t.router({
  getActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          LocalGatewayRouteTableVirtualInterfaceGroupAssociationId: Schema.String,
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteLocalGatewayRouteTableVirtualInterfaceGroupAssociation'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
