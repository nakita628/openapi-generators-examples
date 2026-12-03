import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionAssociateSubnetCidrBlockRouter = t.router({
  getActionAssociateSubnetCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Ipv6CidrBlock: Schema.String,
          SubnetId: Schema.String,
          Action: Schema.Literal('AssociateSubnetCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateSubnetCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AssociateSubnetCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
