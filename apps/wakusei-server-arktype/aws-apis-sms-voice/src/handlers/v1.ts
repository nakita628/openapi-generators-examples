import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV1SmsVoiceConfigurationSets = os
  .route({
    method: 'GET',
    path: '/v1/sms-voice/configuration-sets',
    description:
      'List all of the configuration sets associated with your Amazon Pinpoint account in the current region.',
    successDescription: 'Success',
  })
  .input(type({ 'NextToken?': type('string'), 'PageSize?': type('string') }))
  .output(ListConfigurationSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SmsVoiceConfigurationSets = os
  .route({
    method: 'POST',
    path: '/v1/sms-voice/configuration-sets',
    description:
      'Create a new configuration set. After you create the configuration set, you can add one or more event destinations to it.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ConfigurationSetName?': type('string').describe(
        'The name that you want to give the configuration set.',
      ),
    }),
  )
  .output(CreateConfigurationSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations = os
  .route({
    method: 'GET',
    path: '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    description:
      'Obtain information about an event destination, including the types of events it reports, the Amazon Resource Name (ARN) of the destination, and the name of the event destination.',
    successDescription: 'Success',
  })
  .input(type({ ConfigurationSetName: type('string') }))
  .output(GetConfigurationSetEventDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinations = os
  .route({
    method: 'POST',
    path: '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations',
    description: 'Create a new event destination in a configuration set.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationSetName: type('string'),
      'EventDestination?': type({
        'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
        'Enabled?': type(BooleanSchema).and(
          type('unknown').describe(
            'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
          ),
        ),
        'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
        'MatchingEventTypes?': EventTypesSchema,
        'SnsDestination?': SnsDestinationSchema,
      }).describe('An object that defines a single event destination.'),
      'EventDestinationName?': type('string').describe(
        'A name that identifies the event destination.',
      ),
    }),
  )
  .output(CreateConfigurationSetEventDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetName = os
  .route({
    method: 'DELETE',
    path: '/v1/sms-voice/configuration-sets/{ConfigurationSetName}',
    description: 'Deletes an existing configuration set.',
    successDescription: 'Success',
  })
  .input(type({ ConfigurationSetName: type('string') }))
  .output(DeleteConfigurationSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os
    .route({
      method: 'PUT',
      path: '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description:
        'Update an event destination in a configuration set. An event destination is a location that you publish information about your voice calls to. For example, you can log an event to an Amazon CloudWatch destination when a call fails.',
      successDescription: 'Success',
    })
    .input(
      type({
        ConfigurationSetName: type('string'),
        EventDestinationName: type('string'),
        'EventDestination?': type({
          'CloudWatchLogsDestination?': CloudWatchLogsDestinationSchema,
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether or not the event destination is enabled. If the event destination is enabled, then Amazon Pinpoint sends response data to the specified event destination.',
            ),
          ),
          'KinesisFirehoseDestination?': KinesisFirehoseDestinationSchema,
          'MatchingEventTypes?': EventTypesSchema,
          'SnsDestination?': SnsDestinationSchema,
        }).describe('An object that defines a single event destination.'),
      }),
    )
    .output(UpdateConfigurationSetEventDestinationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1SmsVoiceConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName =
  os
    .route({
      method: 'DELETE',
      path: '/v1/sms-voice/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
      description: 'Deletes an event destination in a configuration set.',
      successDescription: 'Success',
    })
    .input(type({ ConfigurationSetName: type('string'), EventDestinationName: type('string') }))
    .output(DeleteConfigurationSetEventDestinationResponseSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1SmsVoiceVoiceMessage = os
  .route({
    method: 'POST',
    path: '/v1/sms-voice/voice/message',
    description: "Create a new voice message and send it to a recipient's phone number.",
    successDescription: 'Success',
  })
  .input(
    type({
      'CallerId?': type('string').describe(
        "The phone number that appears on recipients' devices when they receive the message.",
      ),
      'ConfigurationSetName?': type('string').describe(
        'The name of the configuration set that you want to use to send the message.',
      ),
      'Content?': type({
        'CallInstructionsMessage?': CallInstructionsMessageTypeSchema,
        'PlainTextMessage?': PlainTextMessageTypeSchema,
        'SSMLMessage?': SSMLMessageTypeSchema,
      }).describe(
        'An object that contains a voice message and information about the recipient that you want to send it to.',
      ),
      'DestinationPhoneNumber?': type('string').describe(
        'The phone number that you want to send the voice message to.',
      ),
      'OriginationPhoneNumber?': type('string').describe(
        "The phone number that Amazon Pinpoint should use to send the voice message. This isn't necessarily the phone number that appears on recipients' devices when they receive the message, because you can specify a CallerId parameter in the request.",
      ),
    }),
  )
  .output(SendVoiceMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
