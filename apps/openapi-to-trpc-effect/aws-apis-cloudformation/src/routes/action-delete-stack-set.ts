import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteStackSetRouter = t.router({
  getActionDeleteStackSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          StackSetName: Schema.String,
          CallAs: Schema.optionalKey(Schema.Literals(['SELF', 'DELEGATED_ADMIN'])),
          Action: Schema.Literal('DeleteStackSet'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStackSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteStackSet'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
