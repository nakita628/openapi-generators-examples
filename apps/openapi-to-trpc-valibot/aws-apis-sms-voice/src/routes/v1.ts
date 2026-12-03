import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ NextToken: v.string(), PageSize: v.string() })))
    .output(ListConfigurationSetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSets: t.procedure
    .input(
      v.partial(
        v.object({
          ConfigurationSetName: v.pipe(
            v.string(),
            v.description('The name that you want to give the configuration set.'),
          ),
        }),
      ),
    )
    .output(CreateConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(v.object({ ConfigurationSetName: v.string() }))
    .output(GetConfigurationSetEventDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations: t.procedure
    .input(
      v.object({
        ConfigurationSetName: v.string(),
        EventDestination: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CloudWatchLogsDestination: CloudWatchLogsDestinationSchema,
                Enabled: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                    ),
                  ),
                ]),
                KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
                MatchingEventTypes: EventTypesSchema,
                SnsDestination: SnsDestinationSchema,
              }),
            ),
            v.description('An object that defines a single event destination.'),
          ),
        ),
        EventDestinationName: v.optional(
          v.pipe(v.string(), v.description('A name that identifies the event destination.')),
        ),
      }),
    )
    .output(CreateConfigurationSetEventDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetName: t.procedure
    .input(v.object({ ConfigurationSetName: v.string() }))
    .output(DeleteConfigurationSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(
        v.object({
          ConfigurationSetName: v.string(),
          EventDestinationName: v.string(),
          EventDestination: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  CloudWatchLogsDestination: CloudWatchLogsDestinationSchema,
                  Enabled: v.intersect([
                    BooleanSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
                      ),
                    ),
                  ]),
                  KinesisFirehoseDestination: KinesisFirehoseDestinationSchema,
                  MatchingEventTypes: EventTypesSchema,
                  SnsDestination: SnsDestinationSchema,
                }),
              ),
              v.description('An object that defines a single event destination.'),
            ),
          ),
        }),
      )
      .output(UpdateConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName:
    t.procedure
      .input(v.object({ ConfigurationSetName: v.string(), EventDestinationName: v.string() }))
      .output(DeleteConfigurationSetEventDestinationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1SmsVoiceVoiceMessage: t.procedure
    .input(
      v.partial(
        v.object({
          CallerId: v.pipe(
            v.string(),
            v.description(
              "The phone number that appears on recipients' devices when they receive the message.",
            ),
          ),
          ConfigurationSetName: v.pipe(
            v.string(),
            v.description(
              'The name of the configuration set that you want to use to send the message.',
            ),
          ),
          Content: v.pipe(
            v.partial(
              v.object({
                CallInstructionsMessage: CallInstructionsMessageTypeSchema,
                PlainTextMessage: PlainTextMessageTypeSchema,
                SSMLMessage: SSMLMessageTypeSchema,
              }),
            ),
            v.description(
              'An object that contains a voice message and information about the recipient that you want to send it to.',
            ),
          ),
          DestinationPhoneNumber: v.pipe(
            v.string(),
            v.description('The phone number that you want to send the voice message to.'),
          ),
          OriginationPhoneNumber: v.pipe(
            v.string(),
            v.description(
              "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
            ),
          ),
        }),
      ),
    )
    .output(SendVoiceMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
