import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphAppCatalogsSchema, MicrosoftGraphTeamsAppSchema } from '../components'

export const getAppCatalogs = os
  .route({
    method: 'GET',
    path: '/appCatalogs',
    tags: ['appCatalogs.appCatalogs'],
    summary: 'Get appCatalogs',
  })
  .input(
    v.object({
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
          v.array(v.picklist(['id', 'teamsApps'])),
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
          v.array(v.picklist(['*', 'teamsApps'])),
          v.check((input) => new Set(input).size === input.length),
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
              'distributionMethod',
              'distributionMethod desc',
              'externalId',
              'externalId desc',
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
          v.array(
            v.picklist(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          ),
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
          v.array(v.picklist(['*', 'appDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Get teamsApps from appCatalogs',
  })
  .input(
    v.object({
      'teamsApp-id': v.string(),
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
          v.array(
            v.picklist(['id', 'displayName', 'distributionMethod', 'externalId', 'appDefinitions']),
          ),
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
          v.array(v.picklist(['*', 'appDefinitions'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'teamsApp-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property teamsApps in appCatalogs',
  })
  .input(v.object({ 'teamsApp-id': v.string() }))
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
    v.object({
      'teamsApp-id': v.string(),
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
          v.array(
            v.picklist([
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
          ),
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
          v.array(v.picklist(['*', 'bot'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'teamsApp-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsCount = os
  .route({
    method: 'GET',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'teamsApp-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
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
    v.object({
      'teamsApp-id': v.string(),
      'teamsAppDefinition-id': v.string(),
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
          v.array(
            v.picklist([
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
          ),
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
          v.array(v.picklist(['*', 'bot'])),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionId = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property appDefinitions in appCatalogs',
  })
  .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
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
    v.object({
      'teamsApp-id': v.string(),
      'teamsAppDefinition-id': v.string(),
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
          v.array(v.literal('id')),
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

export const deleteAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'DELETE',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Delete navigation property bot for appCatalogs',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppCatalogsTeamsAppsTeamsAppIdAppDefinitionsTeamsAppDefinitionIdBot = os
  .route({
    method: 'PATCH',
    path: '/appCatalogs/teamsApps/{teamsApp-id}/appDefinitions/{teamsAppDefinition-id}/bot',
    tags: ['appCatalogs.teamsApp'],
    summary: 'Update the navigation property bot in appCatalogs',
  })
  .input(v.object({ 'teamsApp-id': v.string(), 'teamsAppDefinition-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
