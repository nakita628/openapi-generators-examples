import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionRecordHandlerProgressRouter = t.router({
  getActionRecordHandlerProgress: t.procedure
    .input(
      v.object({
        BearerToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        OperationStatus: v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        CurrentOperationStatus: v.optional(
          v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        ),
        StatusMessage: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        ErrorCode: v.optional(
          v.picklist([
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
        ResourceModel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('RecordHandlerProgress'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRecordHandlerProgress: t.procedure
    .input(
      v.object({ Action: v.literal('RecordHandlerProgress'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
