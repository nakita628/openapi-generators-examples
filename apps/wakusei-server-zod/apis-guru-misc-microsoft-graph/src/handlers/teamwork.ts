import { os } from '@orpc/server'
import * as z from 'zod'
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
            z
              .array(z.enum(['id', 'workforceIntegrations']))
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
              .array(z.enum(['*', 'workforceIntegrations']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
    z.object({
      activityType: z.string().nullable().exactOptional(),
      chainId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .exactOptional(),
      previewText: z.union([MicrosoftGraphItemBodySchema, z.object({}).nullable()]).exactOptional(),
      recipients: z
        .array(
          z.union([MicrosoftGraphTeamworkNotificationRecipientSchema, z.object({}).nullable()]),
        )
        .exactOptional(),
      teamsAppId: z.string().nullable().exactOptional(),
      templateParameters: z
        .array(z.union([MicrosoftGraphKeyValuePairSchema, z.object({}).nullable()]))
        .exactOptional(),
      topic: z
        .union([MicrosoftGraphTeamworkActivityTopicSchema, z.object({}).nullable()])
        .exactOptional(),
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'GET',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Get workforceIntegrations from teamwork',
  })
  .input(
    z.object({
      'workforceIntegration-id': z.string(),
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'workforceIntegration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamworkWorkforceIntegrationsWorkforceIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/teamwork/workforceIntegrations/{workforceIntegration-id}',
    tags: ['teamwork.workforceIntegration'],
    summary: 'Update the navigation property workforceIntegrations in teamwork',
  })
  .input(z.object({ 'workforceIntegration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
