import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  CreateSipMediaApplicationCallResponseSchema,
  CreateSipMediaApplicationResponseSchema,
  GetSipMediaApplicationLoggingConfigurationResponseSchema,
  GetSipMediaApplicationResponseSchema,
  ListSipMediaApplicationsResponseSchema,
  PutSipMediaApplicationLoggingConfigurationResponseSchema,
  SensitiveStringSchema,
  SipMediaApplicationEndpointSchema,
  UpdateSipMediaApplicationCallResponseSchema,
  UpdateSipMediaApplicationResponseSchema,
} from '../components'

export const getSipMediaApplications = os
  .route({
    method: 'GET',
    path: '/sip-media-applications',
    description: "Lists the SIP media applications under the administrator's AWS account.",
    successDescription: 'Success',
  })
  .input(
    type({
      'max-results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 99'),
      'next-token?': type('string').narrow(
        (data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSipMediaApplicationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSipMediaApplications = os
  .route({
    method: 'POST',
    path: '/sip-media-applications',
    description: 'Creates a SIP media application.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      AwsRegion: type('string').describe('The AWS Region assigned to the SIP media application.'),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The SIP media application name.'),
      Endpoints: type(type(SipMediaApplicationEndpointSchema).array())
        .and(type('unknown[] == 1'))
        .describe(
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
        ),
    }),
  )
  .output(CreateSipMediaApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSipMediaApplicationsSipMediaApplicationIdCalls = os
  .route({
    method: 'POST',
    path: '/sip-media-applications/{sipMediaApplicationId}/calls',
    description:
      'Creates an outbound call to a phone number from the phone number specified in the request, and it invokes the endpoint of the specified <code>sipMediaApplicationId</code>.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      sipMediaApplicationId: type('string').and(/.*\S.*/),
      FromPhoneNumber: type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe(
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
        ),
      ToPhoneNumber: type('string')
        .and(/^\+?[1-9]\d{1,14}$/)
        .describe('The phone number that the service should call.'),
      'SipHeaders?': type({ '[string]': SensitiveStringSchema }).describe(
        'The SIP headers added to an outbound call leg.',
      ),
    }),
  )
  .output(CreateSipMediaApplicationCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSipMediaApplicationsSipMediaApplicationId = os
  .route({
    method: 'GET',
    path: '/sip-media-applications/{sipMediaApplicationId}',
    description:
      'Retrieves the information for a SIP media application, including name, AWS Region, and endpoints.',
    successDescription: 'Success',
  })
  .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
  .output(GetSipMediaApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSipMediaApplicationsSipMediaApplicationId = os
  .route({
    method: 'PUT',
    path: '/sip-media-applications/{sipMediaApplicationId}',
    description: 'Updates the details of the specified SIP media application.',
    successDescription: 'Success',
  })
  .input(
    type({
      sipMediaApplicationId: type('string').and(/.*\S.*/),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The new name for the specified SIP media application.'),
      'Endpoints?': type(type(SipMediaApplicationEndpointSchema).array())
        .and(type('unknown[] == 1'))
        .describe('The new set of endpoints for the specified SIP media application.'),
    }),
  )
  .output(UpdateSipMediaApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSipMediaApplicationsSipMediaApplicationId = os
  .route({
    method: 'DELETE',
    path: '/sip-media-applications/{sipMediaApplicationId}',
    description: 'Deletes a SIP media application.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    description: 'Returns the logging configuration for the specified SIP media application.',
    successDescription: 'Success',
  })
  .input(type({ sipMediaApplicationId: type('string').and(/.*\S.*/) }))
  .output(GetSipMediaApplicationLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration = os
  .route({
    method: 'PUT',
    path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    description: 'Updates the logging configuration for the specified SIP media application.',
    successDescription: 'Success',
  })
  .input(
    type({
      sipMediaApplicationId: type('string').and(/.*\S.*/),
      'SipMediaApplicationLoggingConfiguration?': type({
        'EnableSipMediaApplicationMessageLogs?': type(BooleanSchema).and(
          type('unknown').describe(
            'Enables application message logs for the SIP media application.',
          ),
        ),
      }).describe('Logging configuration of the SIP media application.'),
    }),
  )
  .output(PutSipMediaApplicationLoggingConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId = os
  .route({
    method: 'POST',
    path: '/sip-media-applications/{sipMediaApplicationId}/calls/{transactionId}',
    description:
      'Invokes the AWS Lambda function associated with the SIP media application and transaction ID in an update request. The Lambda function can then return a new set of actions.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    type({
      sipMediaApplicationId: type('string').and(/.*\S.*/),
      transactionId: type('string').and(/.*\S.*/),
      Arguments: type({ '[string]': SensitiveStringSchema }).describe(
        'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
      ),
    }),
  )
  .output(UpdateSipMediaApplicationCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
