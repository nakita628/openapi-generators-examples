import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDisassociateIamInstanceProfileRouter = t.router({
  getActionDisassociateIamInstanceProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AssociationId: Schema.String,
          Action: Schema.Literal('DisassociateIamInstanceProfile'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateIamInstanceProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DisassociateIamInstanceProfile'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
