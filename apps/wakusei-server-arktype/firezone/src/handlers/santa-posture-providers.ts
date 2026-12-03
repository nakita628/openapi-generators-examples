import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
} from '../components'

export const getSantaPostureProviders = os
  .route({
    method: 'GET',
    path: '/santa_posture_providers',
    tags: ['Santa Posture Providers'],
    summary: 'List Santa posture providers',
    successDescription: 'Santa posture provider response',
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
  .output(SantaPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSantaPostureProvidersId = os
  .route({
    method: 'GET',
    path: '/santa_posture_providers/{id}',
    tags: ['Santa Posture Providers'],
    summary: 'Show a Santa posture provider',
    successDescription: 'Santa posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(SantaPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSantaPostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/santa_posture_providers/{id}',
    tags: ['Santa Posture Providers'],
    summary: 'Update a Santa posture provider',
    description:
      'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Santa posture provider response',
  })
  .input(
    type({
      id: type('string'),
      santa_posture_provider: type({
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
  .output(SantaPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSantaPostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/santa_posture_providers/{id}',
    tags: ['Santa Posture Providers'],
    summary: 'Delete a Santa posture provider',
    description:
      'Deletes a Santa posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Santa\nprovider is left, `santa.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'Santa posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(SantaPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSantaPostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/santa_posture_providers/{id}',
    tags: ['Santa Posture Providers'],
    summary: 'Update a Santa posture provider',
    description:
      'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Santa posture provider response',
  })
  .input(
    type({
      id: type('string'),
      santa_posture_provider: type({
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
  .output(SantaPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
