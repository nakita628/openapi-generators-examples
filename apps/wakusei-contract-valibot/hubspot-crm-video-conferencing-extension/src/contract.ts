import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ExternalSettingsSchema } from './components'

export const contract = {
  getCrmExtensionsVideoconferencing202609SettingsAppId: oc
    .route({
      method: 'GET',
      path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
      tags: ['Basic'],
      summary: 'Get settings',
      description: 'Fetch video conference extension settings for your app',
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
    .output(ExternalSettingsSchema),
  putCrmExtensionsVideoconferencing202609SettingsAppId: oc
    .route({
      method: 'PUT',
      path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
      tags: ['Basic'],
      summary: 'Create or update settings',
      description: 'Create or update video conference extension settings for your app',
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
        createMeetingUrl: v.pipe(
          v.string(),
          v.description(
            'A string representing the URL used to create a new meeting. This property is required.',
          ),
          v.metadata({ examples: [null] }),
        ),
        deleteMeetingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URL used to delete a meeting.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        fetchAccountsUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URI used to fetch account information.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        updateMeetingUrl: v.optional(
          v.pipe(
            v.string(),
            v.description('A string representing the URL used to update an existing meeting.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        userVerifyUrl: v.optional(
          v.pipe(
            v.string(),
            v.description("A string representing the URL used to verify a user's identity."),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(ExternalSettingsSchema),
  deleteCrmExtensionsVideoconferencing202609SettingsAppId: oc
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
}
