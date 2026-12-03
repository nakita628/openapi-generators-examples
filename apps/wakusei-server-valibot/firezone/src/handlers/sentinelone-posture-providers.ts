import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
} from '../components'

export const getSentinelonePostureProviders = os
  .route({
    method: 'GET',
    path: '/sentinelone_posture_providers',
    tags: ['SentinelOne Posture Providers'],
    summary: 'List SentinelOne posture providers',
    successDescription: 'SentinelOne posture provider response',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
    }),
  )
  .output(SentinelOnePostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSentinelonePostureProvidersId = os
  .route({
    method: 'GET',
    path: '/sentinelone_posture_providers/{id}',
    tags: ['SentinelOne Posture Providers'],
    summary: 'Show a SentinelOne posture provider',
    successDescription: 'SentinelOne posture provider response',
  })
  .input(v.object({ id: v.string() }))
  .output(SentinelOnePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSentinelonePostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/sentinelone_posture_providers/{id}',
    tags: ['SentinelOne Posture Providers'],
    summary: 'Update a SentinelOne posture provider',
    description:
      'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'SentinelOne posture provider response',
  })
  .input(
    v.object({
      id: v.string(),
      sentinelone_posture_provider: v.partial(
        v.strictObject({
          is_disabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description("Name shown to admins, unique across the account's posture providers"),
            v.metadata({ examples: ['SentinelOne'] }),
          ),
        }),
      ),
    }),
  )
  .output(SentinelOnePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSentinelonePostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/sentinelone_posture_providers/{id}',
    tags: ['SentinelOne Posture Providers'],
    summary: 'Delete a SentinelOne posture provider',
    description:
      'Deletes a SentinelOne posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled SentinelOne\nprovider is left, `sentinelone.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'SentinelOne posture provider response',
  })
  .input(v.object({ id: v.string() }))
  .output(SentinelOnePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSentinelonePostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/sentinelone_posture_providers/{id}',
    tags: ['SentinelOne Posture Providers'],
    summary: 'Update a SentinelOne posture provider',
    description:
      'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'SentinelOne posture provider response',
  })
  .input(
    v.object({
      id: v.string(),
      sentinelone_posture_provider: v.partial(
        v.strictObject({
          is_disabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description("Name shown to admins, unique across the account's posture providers"),
            v.metadata({ examples: ['SentinelOne'] }),
          ),
        }),
      ),
    }),
  )
  .output(SentinelOnePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
