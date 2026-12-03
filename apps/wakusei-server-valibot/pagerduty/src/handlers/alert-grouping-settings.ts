import { os } from '@orpc/server'
import * as v from 'valibot'
import { AlertGroupingSettingSchema } from '../components'

export const getAlertGroupingSettings = os
  .route({
    method: 'GET',
    path: '/alert_grouping_settings',
    tags: ['Alert Grouping Settings'],
    summary: 'List alert grouping settings',
    description:
      'List all of your alert grouping settings including both single service settings and global content based settings.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'An array of alert grouping settings.',
  })
  .input(
    v.object({
      after: v.optional(v.string()),
      before: v.optional(v.string()),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      'service_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.object({
      alert_grouping_settings: v.pipe(
        v.array(AlertGroupingSettingSchema),
        v.description('The list of alert grouping settings your account has.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAlertGroupingSettings = os
  .route({
    method: 'POST',
    path: '/alert_grouping_settings',
    tags: ['Alert Grouping Settings'],
    summary: 'Create an Alert Grouping Setting',
    description:
      'Create a new Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nThis endpoint will be used to create an instance of AlertGroupingSettings for either one service or many services that are in the alert group setting.\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 201,
    successDescription: 'The new Alert Grouping Setting.',
  })
  .input(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
  .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAlertGroupingSettingsId = os
  .route({
    method: 'GET',
    path: '/alert_grouping_settings/{id}',
    tags: ['Alert Grouping Settings'],
    summary: 'Get an Alert Grouping Setting',
    description:
      'Get an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The Alert Grouping Setting.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAlertGroupingSettingsId = os
  .route({
    method: 'PUT',
    path: '/alert_grouping_settings/{id}',
    tags: ['Alert Grouping Settings'],
    summary: 'Update an Alert Grouping Setting',
    description:
      'Update an Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nif `services` are not provided in the request, then the existing services will not be removed from the setting.\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The updated Alert Grouping Setting.',
  })
  .input(v.object({ id: v.string(), alert_grouping_setting: AlertGroupingSettingSchema }))
  .output(v.object({ alert_grouping_setting: AlertGroupingSettingSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAlertGroupingSettingsId = os
  .route({
    method: 'DELETE',
    path: '/alert_grouping_settings/{id}',
    tags: ['Alert Grouping Settings'],
    summary: 'Delete an Alert Grouping Setting',
    description:
      'Delete an existing Alert Grouping Setting.\n\nThe settings part of Alert Grouper service allows us to create Alert Grouping Settings and configs that are required to be used during grouping of the alerts.\n\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Alert Grouping Setting was deleted successfully.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
