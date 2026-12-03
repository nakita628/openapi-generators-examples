import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ChannelConnectionSettingsResponseSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  MarkRecordingAsReadyRequestSchema,
  RecordingSettingsResponseSchema,
  SettingsResponseSchema,
} from './components'

export const contract = {
  postCrmExtensionsCalling202609InboundCall: oc
    .route({
      method: 'POST',
      path: '/crm/extensions/calling/2026-09/inbound-call',
      tags: ['Advanced'],
      summary: 'Submit details of an inbound call to the CRM.',
      description:
        'This endpoint allows you to submit information about an inbound call to the CRM system. The request must include details such as the external call ID, call status, and involved phone numbers. This operation helps in logging and managing inbound call data within the CRM.',
      successDescription: 'successful operation',
    })
    .input(CompletedThirdPartyCallRequestSchema)
    .output(CompletedThirdPartyCallResponseSchema),
  postCrmExtensionsCalling202609RecordingsReady: oc
    .route({
      method: 'POST',
      path: '/crm/extensions/calling/2026-09/recordings/ready',
      tags: ['Advanced'],
      summary: 'Mark a call recording as ready for retrieval.',
      description:
        'This endpoint is used to mark a call recording as ready. It requires the engagementId to identify the specific recording.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(MarkRecordingAsReadyRequestSchema),
  getCrmExtensionsCalling202609AppIdSettings: oc
    .route({
      method: 'GET',
      path: '/crm/extensions/calling/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Retrieve the calling extension settings for a specific app.',
      description:
        'Retrieve the current settings of the calling extension for the specified appId. ',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SettingsResponseSchema),
  postCrmExtensionsCalling202609AppIdSettings: oc
    .route({
      method: 'POST',
      path: '/crm/extensions/calling/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Create new calling extension settings for a specific app.',
      description:
        'Create new settings for the calling extension associated with the specified appId.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the height of the calling extension interface.'),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension is ready for use.'),
          v.metadata({ examples: [null] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the calling extension.'),
          v.metadata({ examples: [null] }),
        ),
        supportsCustomObjects: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension supports custom objects.'),
          v.metadata({ examples: [null] }),
        ),
        supportsInboundCalling: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension supports inbound calling.'),
          v.metadata({ examples: [null] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL associated with the calling extension.'),
          v.metadata({ examples: [null] }),
        ),
        usesCallingWindow: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension uses a separate calling window.'),
          v.metadata({ examples: [null] }),
        ),
        usesRemote: v.pipe(
          v.boolean(),
          v.description('Indicates if the calling extension uses remote services.'),
          v.metadata({ examples: [null] }),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Specifies the width of the calling extension interface.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(SettingsResponseSchema),
  deleteCrmExtensionsCalling202609AppIdSettings: oc
    .route({
      method: 'DELETE',
      path: '/crm/extensions/calling/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Delete the calling extension settings for a specific app.',
      description:
        'Remove the calling extension settings associated with the specified appId. This action cannot be undone.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  patchCrmExtensionsCalling202609AppIdSettings: oc
    .route({
      method: 'PATCH',
      path: '/crm/extensions/calling/2026-09/{appId}/settings',
      tags: ['Basic'],
      summary: 'Update the calling extension settings for a specific app.',
      description:
        'Modify existing calling extension settings for the specified appId. Only the fields provided in the request will be updated.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The height setting for the calling extension interface.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        isReady: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies whether the calling extension is ready for use.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the calling extension.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        supportsCustomObjects: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension supports custom objects.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        supportsInboundCalling: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension supports inbound calling.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL associated with the calling extension settings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        usesCallingWindow: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension uses a calling window.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        usesRemote: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates if the calling extension uses a remote connection.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The width setting for the calling extension interface.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(SettingsResponseSchema),
  getCrmExtensionsCalling202609AppIdSettingsChannelConnection: oc
    .route({
      method: 'GET',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
      tags: ['Basic'],
      summary: 'Retrieve the channel connection settings for a specific app.',
      description: 'Access the current channel connection settings for the specified app.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema),
  postCrmExtensionsCalling202609AppIdSettingsChannelConnection: oc
    .route({
      method: 'POST',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
      tags: ['Basic'],
      summary: 'Create new channel connection settings for a specific app.',
      description: 'Establish new channel connection settings for the specified app.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.pipe(
          v.boolean(),
          v.description('Indicates whether the channel connection settings are ready.'),
          v.metadata({ examples: [null] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL associated with the channel connection settings.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema),
  deleteCrmExtensionsCalling202609AppIdSettingsChannelConnection: oc
    .route({
      method: 'DELETE',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
      tags: ['Basic'],
      summary: 'Remove the channel connection settings for a specific app.',
      description: 'Delete the channel connection settings associated with the specified app.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
  patchCrmExtensionsCalling202609AppIdSettingsChannelConnection: oc
    .route({
      method: 'PATCH',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
      tags: ['Basic'],
      summary: 'Update the channel connection settings for a specific app.',
      description: 'Modify the existing channel connection settings for the specified app.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        isReady: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the channel connection settings are ready.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL for the channel connection settings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ChannelConnectionSettingsResponseSchema),
  getCrmExtensionsCalling202609AppIdSettingsRecording: oc
    .route({
      method: 'GET',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/recording',
      tags: ['Basic'],
      summary: 'Retrieve recording settings for an app.',
      description:
        'Retrieve the current recording settings for a specific app using the provided app ID.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema),
  postCrmExtensionsCalling202609AppIdSettingsRecording: oc
    .route({
      method: 'POST',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/recording',
      tags: ['Basic'],
      summary: 'Create recording settings for an app.',
      description: 'Create new recording settings for a specific app using the provided app ID.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        urlToRetrieveAuthedRecording: v.pipe(
          v.string(),
          v.description('The URL used to access authenticated call recordings.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema),
  patchCrmExtensionsCalling202609AppIdSettingsRecording: oc
    .route({
      method: 'PATCH',
      path: '/crm/extensions/calling/2026-09/{appId}/settings/recording',
      tags: ['Basic'],
      summary: 'Update recording settings for an app.',
      description: 'Update the recording settings for a specific app using the provided app ID.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        appId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [null] }),
        ),
        urlToRetrieveAuthedRecording: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL used to access authenticated call recordings.'),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(RecordingSettingsResponseSchema),
}
