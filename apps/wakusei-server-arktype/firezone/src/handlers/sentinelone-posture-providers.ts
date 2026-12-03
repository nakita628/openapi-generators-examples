import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      sentinelone_posture_provider: type({
        'is_disabled?': type('boolean').describe(
          'Whether the provider is disabled. A provider can be enabled only while it is verified.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("Name shown to admins, unique across the account's posture providers"),
        '+': 'reject',
      }),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      sentinelone_posture_provider: type({
        'is_disabled?': type('boolean').describe(
          'Whether the provider is disabled. A provider can be enabled only while it is verified.',
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe("Name shown to admins, unique across the account's posture providers"),
        '+': 'reject',
      }),
    }),
  )
  .output(SentinelOnePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
