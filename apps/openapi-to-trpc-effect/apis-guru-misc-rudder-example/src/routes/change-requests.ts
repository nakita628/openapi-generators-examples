import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const changeRequestsRouter = t.router({
  getChangeRequestsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Change request id',
            jsonSchemaExamples: [37],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('changeRequestDetails').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Change request id',
            jsonSchemaExamples: [37],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Change request description' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Change request name' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateChangeRequest').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangeRequestsChangeRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Change request id',
            jsonSchemaExamples: [37],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('declineChangeRequest').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changeRequestId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Change request id',
            jsonSchemaExamples: [37],
          }),
          status: Schema.optionalKey(
            Schema.Literals(['pending deployment', 'deployed']).annotate({
              description: 'New status of the change request',
              jsonSchemaExamples: ['deployed'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('acceptChangeRequest').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ rules: Schema.Array(ChangeRequestSchema) }),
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
