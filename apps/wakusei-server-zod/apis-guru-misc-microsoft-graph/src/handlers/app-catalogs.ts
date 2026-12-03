import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphAppCatalogsSchema, MicrosoftGraphTeamsAppSchema } from '../components'

export const getAppCatalogs = os
  .route({
    method: 'GET',
    path: '/appCatalogs',
    tags: ['appCatalogs.appCatalogs'],
    summary: 'Get appCatalogs',
  })
  .input(
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['id', 'teamsApps'])).refine((val) => new Set(val).size === val.length),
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
            z.array(z.enum(['*', 'teamsApps'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogs = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs',
    tags: ['appCatalogs.appCatalogs'],
    summary: 'Update appCatalogs',
  })
  .input(MicrosoftGraphAppCatalogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsApps = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps',
    tags: ['appCatalogs.teamsApp'],
    summary: 'List teamsApp',
    description:
      "List apps from the Microsoft Teams app catalog.\nThis includes apps from the Microsoft Teams store, as well as apps from your organization's app catalog (the tenant app catalog). To get apps from your organization's app catalog only, specify `organization` as the **distributionMethod** in the request.",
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
                  'distributionMethod',
                  'distributionMethod desc',
                  'externalId',
                  'externalId desc',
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
              .array(
                z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
              )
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
            z
              .array(z.enum(['*', 'appDefinitions']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppCatalogsTeamsApps = os
  .route({
    method: 'POST',
    path: '/appCatalogs/teamsApps',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Publish teamsapp',
    description:
      "Publish an app to the Microsoft Teams apps catalog.\nSpecifically, this API publishes the app to your organization's catalog (the tenant app catalog);\nthe created resource will have a **distributionMethod** property value of `organization`. The **requiresReview** property allows any user to submit an app for review by an administrator. Admins can approve or reject these apps via this API or the Microsoft Teams admin center.",
    successStatus: 201,
  })
  .input(MicrosoftGraphTeamsAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsCount = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get teamsApps from appCatalogs',
  })
  .input(
    z.object({
      'teamsApp-id': z.string(),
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
              .array(
                z.enum(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
              )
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
            z
              .array(z.enum(['*', 'appDefinitions']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'DELETE',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Delete navigation property teamsApps for appCatalogs',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'teamsApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property teamsApps in appCatalogs',
  })
  .input(z.object({ 'teamsApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitions = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get appDefinitions from appCatalogs',
    description: 'The details for each version of the app.',
  })
  .input(
    z.object({
      'teamsApp-id': z.string(),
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
                  'createdBy',
                  'createdBy desc',
                  'description',
                  'description desc',
                  'displayName',
                  'displayName desc',
                  'lastModifiedDateTime',
                  'lastModifiedDateTime desc',
                  'publishingState',
                  'publishingState desc',
                  'shortDescription',
                  'shortDescription desc',
                  'teamsAppId',
                  'teamsAppId desc',
                  'version',
                  'version desc',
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
              .array(
                z.enum([
                  'id',
                  'createdBy',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'publishingState',
                  'shortDescription',
                  'teamsAppId',
                  'version',
                  'bot',
                ]),
              )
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
            z.array(z.enum(['*', 'bot'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppCatalogsTeamsAppsTeamsAppIdAppDefinitions = os
  .route({
    method: 'POST',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update teamsApp',
    description:
      "Update an app previously published to the Microsoft Teams app catalog. To update an app, the **distributionMethod** property for the app must be set to `organization`. This API specifically updates an app published to your organization's app catalog (the tenant app catalog).",
    successStatus: 201,
  })
  .input(z.object({ 'teamsApp-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    z.object({
      'teamsApp-id': z.string(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get appDefinitions from appCatalogs',
    description: 'The details for each version of the app.',
  })
  .input(
    z.object({
      'teamsApp-id': z.string(),
      'teamsAppDefinition-id': z.string(),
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
              .array(
                z.enum([
                  'id',
                  'createdBy',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'publishingState',
                  'shortDescription',
                  'teamsAppId',
                  'version',
                  'bot',
                ]),
              )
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
            z.array(z.enum(['*', 'bot'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId = os
  .route({
    method: 'DELETE',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Delete navigation property appDefinitions for appCatalogs',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property appDefinitions in appCatalogs',
  })
  .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get teamworkBot',
    description: 'Get the bot associated with a specific definition of the  TeamsApp.',
  })
  .input(
    z.object({
      'teamsApp-id': z.string(),
      'teamsAppDefinition-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('id')).refine((val) => new Set(val).size === val.length),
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

export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'DELETE',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Delete navigation property bot for appCatalogs',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property bot in appCatalogs',
  })
  .input(z.object({ 'teamsApp-id': z.string(), 'teamsAppDefinition-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
