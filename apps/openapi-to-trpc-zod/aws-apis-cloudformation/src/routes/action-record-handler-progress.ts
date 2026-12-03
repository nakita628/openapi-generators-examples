import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRecordHandlerProgressRouter = t.router({
  getActionRecordHandlerProgress: t.procedure
    .input(
      z.object({
        BearerToken: z.string().min(1).max(128),
        OperationStatus: z.enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        CurrentOperationStatus: z
          .enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'])
          .exactOptional(),
        StatusMessage: z.string().max(1024).exactOptional(),
        ErrorCode: z
          .enum([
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
          ])
          .exactOptional(),
        ResourceModel: z.string().min(1).max(16384).exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('RecordHandlerProgress'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRecordHandlerProgress: t.procedure
    .input(
      z.object({ Action: z.literal('RecordHandlerProgress'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
