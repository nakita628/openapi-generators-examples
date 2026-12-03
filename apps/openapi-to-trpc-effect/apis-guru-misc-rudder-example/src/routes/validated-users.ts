import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidatedUserSchema } from '../components'

const t = initTRPC.create()

export const validatedUsersRouter = t.router({
  postValidatedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validatedUsers: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['John Do'] }),
          ).annotate({ description: 'list of user to put in validated list' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('addUser').annotate({ description: 'The id of the action' }),
          data: ValidatedUserSchema,
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteValidatedUsersUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['JaneDoe'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('listUsers').annotate({ description: 'The id of the action' }),
          data: Schema.String.annotate({
            description: 'the user removed from validated list',
            jsonSchemaExamples: ['John Do'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
