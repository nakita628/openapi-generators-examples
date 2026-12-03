import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  CallInstructionsMessageTypeSchema,
  CloudWatchLogsDestinationSchema,
  CreateConfigurationSetEventDestinationResponseSchema,
  CreateConfigurationSetResponseSchema,
  DeleteConfigurationSetEventDestinationResponseSchema,
  DeleteConfigurationSetResponseSchema,
  EventTypesSchema,
  GetConfigurationSetEventDestinationsResponseSchema,
  KinesisFirehoseDestinationSchema,
  ListConfigurationSetsResponseSchema,
  PlainTextMessageTypeSchema,
  SSMLMessageTypeSchema,
  SendVoiceMessageResponseSchema,
  SnsDestinationSchema,
  UpdateConfigurationSetEventDestinationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1SmsVoiceConfigurationSets: t.procedure
    .input(
      z.object({ NextToken: z.string().exactOptional(), PageSize: z.string().exactOptional() }),
    )
    .output(ListConfigurationSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSets: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z
          .string()
          .meta({ description: 'The name that you want to give the configuration set.' })
          .exactOptional(),
      }),
    )
    .output(CreateConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(z.object({ ConfigurationSetName: z.string() }))
    .output(GetConfigurationSetEventDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      z.object({
        ConfigurationSetName: z.string(),
        EventDestination: z
          .object({
            CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
            Enabled: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                  }),
              )
              .exactOptional(),
            KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
            MatchingEventTypes: EventTypesSchema.exactOptional(),
            SnsDestination: SnsDestinationSchema.exactOptional(),
          })
          .meta({ description: 'An object that defines a single event destination.' })
          .exactOptional(),
        EventDestinationName: z
          .string()
          .meta({ description: 'A name that identifies the event destination.' })
          .exactOptional(),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetName: t.procedure
    .input(z.object({ ConfigurationSetName: z.string() }))
    .output(DeleteConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        z.object({
          ConfigurationSetName: z.string(),
          EventDestinationName: z.string(),
          EventDestination: z
            .object({
              CloudWatchLogsDestination: CloudWatchLogsDestinationSchema.exactOptional(),
              Enabled: z
                .intersection(
                  BooleanSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                    }),
                )
                .exactOptional(),
              KinesisFirehoseDestination: KinesisFirehoseDestinationSchema.exactOptional(),
              MatchingEventTypes: EventTypesSchema.exactOptional(),
              SnsDestination: SnsDestinationSchema.exactOptional(),
            })
            .meta({ description: 'An object that defines a single event destination.' })
            .exactOptional(),
        }),
      )
      .output(UpdateConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(z.object({ ConfigurationSetName: z.string(), EventDestinationName: z.string() }))
      .output(DeleteConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1SmsVoiceVoiceMessage: t.procedure
    .input(
      z.object({
        CallerId: z
          .string()
          .meta({
            description:
              "The phone number that appears on recipients' devices when they receive the message.",
          })
          .exactOptional(),
        ConfigurationSetName: z
          .string()
          .meta({
            description:
              'The name of the configuration set that you want to use to send the message.',
          })
          .exactOptional(),
        Content: z
          .object({
            CallInstructionsMessage: CallInstructionsMessageTypeSchema.exactOptional(),
            PlainTextMessage: PlainTextMessageTypeSchema.exactOptional(),
            SSMLMessage: SSMLMessageTypeSchema.exactOptional(),
          })
          .meta({
            description:
              'An object that contains a voice message and information about the recipient that you want to send it to.',
          })
          .exactOptional(),
        DestinationPhoneNumber: z
          .string()
          .meta({ description: 'The phone number that you want to send the voice message to.' })
          .exactOptional(),
        OriginationPhoneNumber: z
          .string()
          .meta({
            description:
              "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
          })
          .exactOptional(),
      }),
    )
    .output(SendVoiceMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
