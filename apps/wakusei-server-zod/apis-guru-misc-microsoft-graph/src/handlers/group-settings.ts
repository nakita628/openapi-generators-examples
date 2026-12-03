import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'displayName',
                  'displayName desc',
                  'templateId',
                  'templateId desc',
                  'values',
                  'values desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'templateId', 'values']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    z.object({
      'groupSetting-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'displayName', 'templateId', 'values']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'groupSetting-id': z.string() }))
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
  .input(z.object({ 'groupSetting-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
