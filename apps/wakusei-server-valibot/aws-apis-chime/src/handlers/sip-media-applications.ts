import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(99),
        ),
      ),
      'next-token': v.optional(v.pipe(v.string(), v.maxCodePoints(65535))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      AwsRegion: v.pipe(
        v.string(),
        v.description('The AWS Region assigned to the SIP media application.'),
      ),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The SIP media application name.'),
      ),
      Endpoints: v.pipe(
        v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
        v.description(
          'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
        ),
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
    v.object({
      sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      FromPhoneNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
        v.description(
          'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
        ),
      ),
      ToPhoneNumber: v.pipe(
        v.pipe(v.string(), v.regex(/^\+?[1-9]\d{1,14}$/)),
        v.description('The phone number that the service should call.'),
      ),
      SipHeaders: v.optional(
        v.pipe(
          v.record(v.string(), SensitiveStringSchema),
          v.description('The SIP headers added to an outbound call leg.'),
        ),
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
  .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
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
    v.object({
      sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The new name for the specified SIP media application.'),
        ),
      ),
      Endpoints: v.optional(
        v.pipe(
          v.pipe(v.array(SipMediaApplicationEndpointSchema), v.length(1)),
          v.description('The new set of endpoints for the specified SIP media application.'),
        ),
      ),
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
  .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    description: 'Returns the logging configuration for the specified SIP media application.',
    successDescription: 'Success',
  })
  .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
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
    v.object({
      sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      SipMediaApplicationLoggingConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              EnableSipMediaApplicationMessageLogs: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description('Enables application message logs for the SIP media application.'),
                ),
              ]),
            }),
          ),
          v.description('Logging configuration of the SIP media application.'),
        ),
      ),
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
    v.object({
      sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      transactionId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      Arguments: v.pipe(
        v.record(v.string(), SensitiveStringSchema),
        v.description(
          'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        ),
      ),
    }),
  )
  .output(UpdateSipMediaApplicationCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
