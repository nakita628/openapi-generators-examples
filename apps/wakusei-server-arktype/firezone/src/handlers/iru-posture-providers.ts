import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
} from '../components'

export const getIruPostureProvidersId = os
  .route({
    method: 'GET',
    path: '/iru_posture_providers/{id}',
    tags: ['Iru Posture Providers'],
    summary: 'Show an Iru posture provider',
    successDescription: 'Iru posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(IruPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIruPostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/iru_posture_providers/{id}',
    tags: ['Iru Posture Providers'],
    summary: 'Update an Iru posture provider',
    description:
      'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Iru posture provider response',
  })
  .input(
    type({
      id: type('string'),
      iru_posture_provider: type({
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
  .output(IruPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIruPostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/iru_posture_providers/{id}',
    tags: ['Iru Posture Providers'],
    summary: 'Delete an Iru posture provider',
    description:
      'Deletes an Iru posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Iru\nprovider is left, `iru.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'Iru posture provider response',
  })
  .input(type({ id: type('string') }))
  .output(IruPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIruPostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/iru_posture_providers/{id}',
    tags: ['Iru Posture Providers'],
    summary: 'Update an Iru posture provider',
    description:
      'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Iru posture provider response',
  })
  .input(
    type({
      id: type('string'),
      iru_posture_provider: type({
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
  .output(IruPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIruPostureProviders = os
  .route({
    method: 'GET',
    path: '/iru_posture_providers',
    tags: ['Iru Posture Providers'],
    summary: 'List Iru posture providers',
    successDescription: 'Iru posture provider response',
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
  .output(IruPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
