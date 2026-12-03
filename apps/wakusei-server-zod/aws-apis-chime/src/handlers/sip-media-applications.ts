import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(99),
        )
        .exactOptional(),
      'next-token': z.string().max(65535).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      AwsRegion: z
        .string()
        .meta({ description: 'The AWS Region assigned to the SIP media application.' }),
      Name: z.string().min(1).max(256).meta({ description: 'The SIP media application name.' }),
      Endpoints: z
        .array(SipMediaApplicationEndpointSchema)
        .length(1)
        .meta({
          description:
            'List of endpoints (Lambda Amazon Resource Names) specified for the SIP media application. Currently, only one endpoint is supported.',
        }),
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
    z.object({
      sipMediaApplicationId: z.string().regex(/.*\S.*/),
      FromPhoneNumber: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/)
        .meta({
          description:
            'The phone number that a user calls from. This is a phone number in your Amazon Chime phone number inventory.',
        }),
      ToPhoneNumber: z
        .string()
        .regex(/^\+?[1-9]\d{1,14}$/)
        .meta({ description: 'The phone number that the service should call.' }),
      SipHeaders: z
        .record(z.string(), SensitiveStringSchema)
        .meta({ description: 'The SIP headers added to an outbound call leg.' })
        .exactOptional(),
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
  .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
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
    z.object({
      sipMediaApplicationId: z.string().regex(/.*\S.*/),
      Name: z
        .string()
        .min(1)
        .max(256)
        .meta({ description: 'The new name for the specified SIP media application.' })
        .exactOptional(),
      Endpoints: z
        .array(SipMediaApplicationEndpointSchema)
        .length(1)
        .meta({ description: 'The new set of endpoints for the specified SIP media application.' })
        .exactOptional(),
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
  .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration = os
  .route({
    method: 'GET',
    path: '/sip-media-applications/{sipMediaApplicationId}/logging-configuration',
    description: 'Returns the logging configuration for the specified SIP media application.',
    successDescription: 'Success',
  })
  .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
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
    z.object({
      sipMediaApplicationId: z.string().regex(/.*\S.*/),
      SipMediaApplicationLoggingConfiguration: z
        .object({
          EnableSipMediaApplicationMessageLogs: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description: 'Enables application message logs for the SIP media application.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Logging configuration of the SIP media application.' })
        .exactOptional(),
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
    z.object({
      sipMediaApplicationId: z.string().regex(/.*\S.*/),
      transactionId: z.string().regex(/.*\S.*/),
      Arguments: z
        .record(z.string(), SensitiveStringSchema)
        .meta({
          description:
            'Arguments made available to the Lambda function as part of the <code>CALL_UPDATE_REQUESTED</code> event. Can contain 0-20 key-value pairs.',
        }),
    }),
  )
  .output(UpdateSipMediaApplicationCallResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
