import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRecordHandlerProgress = os
  .route({
    method: 'GET',
    path: '/#Action=RecordHandlerProgress',
    description:
      '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRecordHandlerProgress = os
  .route({
    method: 'POST',
    path: '/#Action=RecordHandlerProgress',
    description:
      '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('RecordHandlerProgress'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
