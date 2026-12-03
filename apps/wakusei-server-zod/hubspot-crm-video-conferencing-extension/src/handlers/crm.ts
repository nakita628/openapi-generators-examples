import { os } from '@orpc/server'
import * as z from 'zod'
import { ExternalSettingsSchema } from '../components'

export const getCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'GET',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Get settings',
    description: 'Fetch video conference extension settings for your app',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
  )
  .output(ExternalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'PUT',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Create or update settings',
    description: 'Create or update video conference extension settings for your app',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
      createMeetingUrl: z
        .string()
        .meta({
          description:
            'A string representing the URL used to create a new meeting. This property is required.',
          examples: [null],
        }),
      deleteMeetingUrl: z
        .string()
        .meta({
          description: 'A string representing the URL used to delete a meeting.',
          examples: [null],
        })
        .exactOptional(),
      fetchAccountsUri: z
        .string()
        .meta({
          description: 'A string representing the URI used to fetch account information.',
          examples: [null],
        })
        .exactOptional(),
      updateMeetingUrl: z
        .string()
        .meta({
          description: 'A string representing the URL used to update an existing meeting.',
          examples: [null],
        })
        .exactOptional(),
      userVerifyUrl: z
        .string()
        .meta({
          description: "A string representing the URL used to verify a user's identity.",
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(ExternalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'DELETE',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Delete settings',
    description: 'Delete video conference extension settings for your app',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      appId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
