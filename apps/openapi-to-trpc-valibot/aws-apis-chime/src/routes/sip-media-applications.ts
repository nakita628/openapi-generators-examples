import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const sipMediaApplicationsRouter = t.router({
  getSipMediaApplications: t.procedure
    .input(
      v.partial(
        v.object({
          'max-results': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99)),
          'next-token': v.pipe(v.string(), v.maxCodePoints(65535)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListSipMediaApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCalls: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipMediaApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(v.object({ sipMediaApplicationId: v.pipe(v.string(), v.regex(/.*\S.*/)) }))
    .output(GetSipMediaApplicationLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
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
                    v.description(
                      'Enables application message logs for the SIP media application.',
                    ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
