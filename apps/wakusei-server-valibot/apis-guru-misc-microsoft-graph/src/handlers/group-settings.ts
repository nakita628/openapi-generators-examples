import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'displayName',
              'displayName desc',
              'templateId',
              'templateId desc',
              'values',
              'values desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'templateId', 'values'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'groupSetting-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName', 'templateId', 'values'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'groupSetting-id': v.string() }))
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
  .input(v.object({ 'groupSetting-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
