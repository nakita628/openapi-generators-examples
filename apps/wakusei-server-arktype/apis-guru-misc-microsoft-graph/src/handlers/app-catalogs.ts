import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphAppCatalogsSchema, MicrosoftGraphTeamsAppSchema } from '../components'

export const getAppCatalogs = os
  .route({
    method: 'GET',
    path: '/appCatalogs',
    tags: ['appCatalogs.appCatalogs'],
    summary: 'Get appCatalogs',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'teamsApps'")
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
          type("'*' | 'teamsApps'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
            "'id' | 'id desc' | 'displayName' | 'displayName desc' | 'distributionMethod' | 'distributionMethod desc' | 'externalId' | 'externalId desc'",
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
          type("'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'")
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
          type("'*' | 'appDefinitions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get teamsApps from appCatalogs',
  })
  .input(
    type({
      'teamsApp-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'displayName' | 'distributionMethod' | 'externalId' | 'appDefinitions'")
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
          type("'*' | 'appDefinitions'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'teamsApp-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property teamsApps in appCatalogs',
  })
  .input(type({ 'teamsApp-id': type('string') }))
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
    type({
      'teamsApp-id': type('string'),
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
            type.enumerated(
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
            ),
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
          type(
            "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'publishingState' | 'shortDescription' | 'teamsAppId' | 'version' | 'bot'",
          )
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
          type("'*' | 'bot'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'teamsApp-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    type({ 'teamsApp-id': type('string'), '$search?': type('string'), '$filter?': type('string') }),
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
    type({
      'teamsApp-id': type('string'),
      'teamsAppDefinition-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'createdBy' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'publishingState' | 'shortDescription' | 'teamsAppId' | 'version' | 'bot'",
          )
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
          type("'*' | 'bot'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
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
  .input(type({ 'teamsApp-id': type('string'), 'teamsAppDefinition-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property appDefinitions in appCatalogs',
  })
  .input(type({ 'teamsApp-id': type('string'), 'teamsAppDefinition-id': type('string') }))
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
    type({
      'teamsApp-id': type('string'),
      'teamsAppDefinition-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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

export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'DELETE',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Delete navigation property bot for appCatalogs',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'teamsApp-id': type('string'), 'teamsAppDefinition-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property bot in appCatalogs',
  })
  .input(type({ 'teamsApp-id': type('string'), 'teamsAppDefinition-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
