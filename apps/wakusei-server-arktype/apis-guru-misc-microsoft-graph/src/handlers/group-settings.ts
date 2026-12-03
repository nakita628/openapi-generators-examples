import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphGroupSettingSchema } from '../components'

export const getGroupSettings = os
  .route({
    method: 'GET',
    path: '/groupSettings',
    tags: ['groupSettings.groupSetting'],
    summary: 'List settings',
    description: 'Retrieve a list of tenant-level or group-specific group settings objects.',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'templateId' | 'templateId desc' | 'values' | 'values desc'",
          )
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'displayName' | 'templateId' | 'values'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupSettings = os
  .route({
    method: 'POST',
    path: '/groupSettings',
    tags: ['groupSettings.groupSetting'],
    summary: 'Create settings',
    description:
      'Create a new setting based on the templates available in groupSettingTemplates. These settings can be at the tenant-level or at the group level. Group settings apply to only Microsoft 365 groups. The template named `Group.Unified` can be used to configure tenant-wide Microsoft 365 group settings, while the template named `Group.Unified.Guest` can be used to configure group-specific settings.',
    successStatus: 201,
  })
  .input(MicrosoftGraphGroupSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupSettingsCount = os
  .route({
    method: 'GET',
    path: '/groupSettings/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupSettingsGroupSettingId = os
  .route({
    method: 'GET',
    path: '/groupSettings/{groupSetting-id}',
    tags: ['groupSettings.groupSetting'],
    summary: 'Get groupSetting',
    description:
      'Retrieve the properties of a specific group setting object. The setting can be a tenant-level or group-specific setting.',
  })
  .input(
    type({
      'groupSetting-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'displayName' | 'templateId' | 'values'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupSettingsGroupSettingId = os
  .route({
    method: 'DELETE',
    path: '/groupSettings/{groupSetting-id}',
    tags: ['groupSettings.groupSetting'],
    summary: 'Delete a group setting',
    description: 'Delete a tenant-level or group-specific groupSetting object.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'groupSetting-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupSettingsGroupSettingId = os
  .route({
    method: 'PATCH',
    path: '/groupSettings/{groupSetting-id}',
    tags: ['groupSettings.groupSetting'],
    summary: 'Update groupSetting',
    description:
      'Update the properties of a groupSetting object for tenant-wide group settings or a specific group setting.',
  })
  .input(type({ 'groupSetting-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
