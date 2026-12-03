import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'workforceIntegrations'")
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
          type("'*' | 'workforceIntegrations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      'activityType?': 'string | null',
      'chainId?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ).or('null'),
      'previewText?': type(MicrosoftGraphItemBodySchema).or(type(type({})).or('null')),
      'recipients?': type(
        type(MicrosoftGraphTeamworkNotificationRecipientSchema).or(type(type({})).or('null')),
      ).array(),
      'teamsAppId?': 'string | null',
      'templateParameters?': type(
        type(MicrosoftGraphKeyValuePairSchema).or(type(type({})).or('null')),
      ).array(),
      'topic?': type(MicrosoftGraphTeamworkActivityTopicSchema).or(type(type({})).or('null')),
    }),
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
            type.enumerated(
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
            "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'apiVersion' | 'displayName' | 'encryption' | 'isActive' | 'supportedEntities' | 'url'",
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
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'GET',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Get workforceIntegrations from teamwork',
  })
  .input(
    type({
      'workforceIntegration-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'createdDateTime' | 'lastModifiedBy' | 'lastModifiedDateTime' | 'apiVersion' | 'displayName' | 'encryption' | 'isActive' | 'supportedEntities' | 'url'",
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
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'workforceIntegration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Update the navigation property workforceIntegrations in teamwork',
  })
  .input(type({ 'workforceIntegration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
