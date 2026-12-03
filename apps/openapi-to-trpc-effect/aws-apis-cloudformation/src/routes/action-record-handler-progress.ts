import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRecordHandlerProgressRouter = t.router({
  getActionRecordHandlerProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          BearerToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          OperationStatus: Schema.Literals(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
          CurrentOperationStatus: Schema.optionalKey(
            Schema.Literals(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
          ),
          StatusMessage: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          ErrorCode: Schema.optionalKey(
            Schema.Literals([
              'NotUpdatable',
              'InvalidRequest',
              'AccessDenied',
              'InvalidCredentials',
              'AlreadyExists',
              'NotFound',
              'ResourceConflict',
              'Throttling',
              'ServiceLimitExceeded',
              'NotStabilized',
              'GeneralServiceException',
              'ServiceInternalError',
              'NetworkFailure',
              'InternalFailure',
              'InvalidTypeConfiguration',
              'HandlerInternalFailure',
              'NonCompliant',
              'Unknown',
              'UnsupportedTarget',
            ]),
          ),
          ResourceModel: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          Action: Schema.Literal('RecordHandlerProgress'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRecordHandlerProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RecordHandlerProgress'),
          Version: Schema.Literal('2010-05-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
