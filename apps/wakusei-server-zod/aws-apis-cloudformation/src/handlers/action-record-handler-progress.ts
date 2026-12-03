import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRecordHandlerProgress = os
  .route({
    method: 'GET',
    path: '/#Action=RecordHandlerProgress',
    description:
      '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRecordHandlerProgress = os
  .route({
    method: 'POST',
    path: '/#Action=RecordHandlerProgress',
    description:
      '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RecordHandlerProgress'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
