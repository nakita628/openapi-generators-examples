import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        height: z
          .int32()
          .meta({
            description: 'Specifies the height of the calling extension interface.',
            examples: [null],
          }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension is ready for use.',
            examples: [null],
          }),
        name: z
          .string()
          .meta({ description: 'The name of the calling extension.', examples: [null] }),
        supportsCustomObjects: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports custom objects.',
            examples: [null],
          }),
        supportsInboundCalling: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports inbound calling.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the calling extension.',
            examples: [null],
          }),
        usesCallingWindow: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a separate calling window.',
            examples: [null],
          }),
        usesRemote: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses remote services.',
            examples: [null],
          }),
        width: z
          .int32()
          .meta({
            description: 'Specifies the width of the calling extension interface.',
            examples: [null],
          }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        height: z
          .int32()
          .meta({
            description: 'The height setting for the calling extension interface.',
            examples: [null],
          })
          .exactOptional(),
        isReady: z
          .boolean()
          .meta({
            description: 'Specifies whether the calling extension is ready for use.',
            examples: [null],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the calling extension.', examples: [null] })
          .exactOptional(),
        supportsCustomObjects: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports custom objects.',
            examples: [null],
          })
          .exactOptional(),
        supportsInboundCalling: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension supports inbound calling.',
            examples: [null],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the calling extension settings.',
            examples: [null],
          })
          .exactOptional(),
        usesCallingWindow: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a calling window.',
            examples: [null],
          })
          .exactOptional(),
        usesRemote: z
          .boolean()
          .meta({
            description: 'Indicates if the calling extension uses a remote connection.',
            examples: [null],
          })
          .exactOptional(),
        width: z
          .int32()
          .meta({
            description: 'The width setting for the calling extension interface.',
            examples: [null],
          })
          .exactOptional(),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates whether the channel connection settings are ready.',
            examples: [null],
          }),
        url: z
          .string()
          .meta({
            description: 'The URL associated with the channel connection settings.',
            examples: [null],
          }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        isReady: z
          .boolean()
          .meta({
            description: 'Indicates whether the channel connection settings are ready.',
            examples: [null],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'The URL for the channel connection settings.', examples: [null] })
          .exactOptional(),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        urlToRetrieveAuthedRecording: z
          .string()
          .meta({
            description: 'The URL used to access authenticated call recordings.',
            examples: [null],
          }),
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
      z.object({
        appId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] }),
        urlToRetrieveAuthedRecording: z
          .string()
          .meta({
            description: 'The URL used to access authenticated call recordings.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(RecordingSettingsResponseSchema),
}
