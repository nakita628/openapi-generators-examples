import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListPushProvidersResponseSchema,
  ResponseSchema,
  UpsertPushProviderRequestSchema,
  UpsertPushProviderResponseSchema,
} from '../components'

export const getPushProviders = os
  .route({
    method: 'GET',
    path: '/push_providers',
    tags: ['Push', 'Settings'],
    summary: 'List push providers',
    description: 'List details of all push providers.',
    successDescription: 'Successful response',
  })
  .output(ListPushProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPushProviders = os
  .route({
    method: 'POST',
    path: '/push_providers',
    tags: ['Push', 'Settings'],
    summary: 'Upsert a push provider',
    description: 'Upsert a push provider for v2 with multi bundle/package support',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(UpsertPushProviderRequestSchema)
  .output(UpsertPushProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePushProvidersTypeName = os
  .route({
    method: 'DELETE',
    path: '/push_providers/{type}/{name}',
    tags: ['Push', 'Settings'],
    summary: 'Delete a push provider',
    description:
      "Delete a push provider from v2 with multi bundle/package support. v1 isn't supported in this endpoint",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      type: z.enum(['apn', 'firebase', 'huawei', 'xiaomi']).meta({ writeOnly: true }),
      name: z.string().min(1).max(36).meta({ writeOnly: true }),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
