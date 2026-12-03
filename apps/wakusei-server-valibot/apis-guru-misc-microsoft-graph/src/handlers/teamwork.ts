import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphItemBodySchema,
  MicrosoftGraphKeyValuePairSchema,
  MicrosoftGraphTeamworkActivityTopicSchema,
  MicrosoftGraphTeamworkNotificationRecipientSchema,
  MicrosoftGraphTeamworkSchema,
  MicrosoftGraphWorkforceIntegrationSchema,
} from '../components'

export const getTeamwork = os
  .route({ method: 'GET', path: '/teamwork', tags: ['teamwork.teamwork'], summary: 'Get teamwork' })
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
          v.array(v.picklist(['id', 'workforceIntegrations'])),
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
          v.array(v.picklist(['*', 'workforceIntegrations'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamwork = os
  .route({
    method: 'PATCH',
    path: '/teamwork',
    tags: ['teamwork.teamwork'],
    summary: 'Update teamwork',
  })
  .input(MicrosoftGraphTeamworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamworkMicrosoftGraphSendActivityNotificationToRecipients = os
  .route({
    method: 'POST',
    path: '/teamwork/microsoft.graph.sendActivityNotificationToRecipients',
    tags: ['teamwork.Actions'],
    summary: 'Invoke action sendActivityNotificationToRecipients',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        activityType: v.nullable(v.string()),
        chainId: v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        previewText: v.union([MicrosoftGraphItemBodySchema, v.nullable(v.object({}))]),
        recipients: v.array(
          v.union([MicrosoftGraphTeamworkNotificationRecipientSchema, v.nullable(v.object({}))]),
        ),
        teamsAppId: v.nullable(v.string()),
        templateParameters: v.array(
          v.union([MicrosoftGraphKeyValuePairSchema, v.nullable(v.object({}))]),
        ),
        topic: v.union([MicrosoftGraphTeamworkActivityTopicSchema, v.nullable(v.object({}))]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamworkWorkforceIntegrations = os
  .route({
    method: 'GET',
    path: '/teamwork/workforceIntegrations',
    tags: ['teamwork.workforceIntegration'],
    summary: 'List workforceIntegrations',
    description: 'Retrieve a list of workforceIntegration objects.',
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
              'createdDateTime',
              'createdDateTime desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'apiVersion',
              'apiVersion desc',
              'displayName',
              'displayName desc',
              'encryption',
              'encryption desc',
              'isActive',
              'isActive desc',
              'supportedEntities',
              'supportedEntities desc',
              'url',
              'url desc',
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'apiVersion',
              'displayName',
              'encryption',
              'isActive',
              'supportedEntities',
              'url',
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
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamworkWorkforceIntegrations = os
  .route({
    method: 'POST',
    path: '/teamwork/workforceIntegrations',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Create workforceIntegration',
    description:
      'Create a new workforceIntegration object.\nYou can set up which entities you want to receive Shifts synchronous change notifications on and set entities to configure filtering by WFM rules eligibility for, including swap requests.',
    successStatus: 201,
  })
  .input(MicrosoftGraphWorkforceIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamworkWorkforceIntegrationsCount = os
  .route({
    method: 'GET',
    path: '/teamwork/workforceIntegrations/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'GET',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Get workforceIntegrations from teamwork',
  })
  .input(
    v.object({
      'workforceIntegration-id': v.string(),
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
              'createdDateTime',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'apiVersion',
              'displayName',
              'encryption',
              'isActive',
              'supportedEntities',
              'url',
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
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Delete navigation property workforceIntegrations for teamwork',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'workforceIntegration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Update the navigation property workforceIntegrations in teamwork',
  })
  .input(v.object({ 'workforceIntegration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
