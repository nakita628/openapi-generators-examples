import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, DelegateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  getActionAddPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TopicArn: Schema.String,
          Label: Schema.String,
          AWSAccountId: Schema.Array(DelegateSchema),
          ActionName: Schema.Array(ActionSchema),
          Action: Schema.Literal('AddPermission'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('AddPermission'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
