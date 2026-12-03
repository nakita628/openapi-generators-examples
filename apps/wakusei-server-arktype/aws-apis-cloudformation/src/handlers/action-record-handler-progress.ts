import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRecordHandlerProgress = os
  .route({
    method: 'GET',
    path: '/#Action=RecordHandlerProgress',
    description:
      '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      BearerToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      OperationStatus: type("'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'"),
      'CurrentOperationStatus?': type("'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'"),
      'StatusMessage?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'ErrorCode?': type.enumerated(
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
      ),
      'ResourceModel?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'ClientRequestToken?': type('string')
        .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'RecordHandlerProgress'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'RecordHandlerProgress'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
