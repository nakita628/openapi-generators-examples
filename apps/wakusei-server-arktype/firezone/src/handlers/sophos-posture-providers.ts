import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SophosPostureProviderListResponseSchema,
  SophosPostureProviderResponseSchema,
} from '../components'

export const getSophosPostureProviders = os
  .route({
    method: 'GET',
    path: '/sophos_posture_providers',
    tags: ['Sophos Posture Providers'],
    summary: 'List Sophos posture providers',
    successDescription: 'Sophos posture provider response',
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
  .output(SophosPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSophosPostureProvidersId = os
  .route({
    method: 'GET',
    path: '/sophos_posture_providers/{id}',
    tags: ['Sophos Posture Providers'],
    summary: 'Show a Sophos posture provider',
    successDescription: 'Sophos posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(SophosPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSophosPostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/sophos_posture_providers/{id}',
    tags: ['Sophos Posture Providers'],
    summary: 'Update a Sophos posture provider',
    description:
      'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Sophos posture provider response',
  })
  .input(
    type({
      id: type('string'),
      sophos_posture_provider: type({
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
  .output(SophosPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSophosPostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/sophos_posture_providers/{id}',
    tags: ['Sophos Posture Providers'],
    summary: 'Delete a Sophos posture provider',
    description:
      'Deletes a Sophos posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Sophos\nprovider is left, `sophos.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'Sophos posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(SophosPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSophosPostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/sophos_posture_providers/{id}',
    tags: ['Sophos Posture Providers'],
    summary: 'Update a Sophos posture provider',
    description:
      'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Sophos posture provider response',
  })
  .input(
    type({
      id: type('string'),
      sophos_posture_provider: type({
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
  .output(SophosPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
