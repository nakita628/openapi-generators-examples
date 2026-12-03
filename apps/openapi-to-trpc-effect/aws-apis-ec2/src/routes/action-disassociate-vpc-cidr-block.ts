import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisassociateVpcCidrBlockRouter = t.router({
  getActionDisassociateVpcCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AssociationId: Schema.String,
          Action: Schema.Literal('DisassociateVpcCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateVpcCidrBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisassociateVpcCidrBlock'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
