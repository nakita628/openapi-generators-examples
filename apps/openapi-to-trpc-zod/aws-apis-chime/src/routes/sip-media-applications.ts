import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const sipMediaApplicationsRouter = t.router({
  getSipMediaApplications: t.procedure
    .input(
      z.object({
        'max-results': z.int().min(1).max(99).exactOptional(),
        'next-token': z.string().max(65535).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSipMediaApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCalls: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
    .output(GetSipMediaApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationId: t.procedure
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
          .meta({
            description: 'The new set of endpoints for the specified SIP media application.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateSipMediaApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipMediaApplicationsSipMediaApplicationId: t.procedure
    .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
    .input(z.object({ sipMediaApplicationId: z.string().regex(/.*\S.*/) }))
    .output(GetSipMediaApplicationLoggingConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSipMediaApplicationsSipMediaApplicationIdLoggingConfiguration: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipMediaApplicationsSipMediaApplicationIdCallsTransactionId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
