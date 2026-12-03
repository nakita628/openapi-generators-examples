import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
} from '../components'

export const getIntunePostureProvidersId = os
  .route({
    method: 'GET',
    path: '/intune_posture_providers/{id}',
    tags: ['Intune Posture Providers'],
    summary: 'Show an Intune posture provider',
    successDescription: 'Intune posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(IntunePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIntunePostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/intune_posture_providers/{id}',
    tags: ['Intune Posture Providers'],
    summary: 'Update an Intune posture provider',
    description:
      'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Intune posture provider response',
  })
  .input(
    type({
      id: type('string'),
      intune_posture_provider: type({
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
  .output(IntunePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntunePostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/intune_posture_providers/{id}',
    tags: ['Intune Posture Providers'],
    summary: 'Delete an Intune posture provider',
    description:
      'Deletes an Intune posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Intune\nprovider is left, `intune.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'Intune posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(IntunePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIntunePostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/intune_posture_providers/{id}',
    tags: ['Intune Posture Providers'],
    summary: 'Update an Intune posture provider',
    description:
      'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Intune posture provider response',
  })
  .input(
    type({
      id: type('string'),
      intune_posture_provider: type({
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
  .output(IntunePostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntunePostureProviders = os
  .route({
    method: 'GET',
    path: '/intune_posture_providers',
    tags: ['Intune Posture Providers'],
    summary: 'List Intune posture providers',
    successDescription: 'Intune posture provider response',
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
  .output(IntunePostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
