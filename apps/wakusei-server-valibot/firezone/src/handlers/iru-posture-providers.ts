import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      iru_posture_provider: v.partial(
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
            v.metadata({ examples: ['Iru'] }),
          ),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      iru_posture_provider: v.partial(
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
            v.metadata({ examples: ['Iru'] }),
          ),
        }),
      ),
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
  .output(IruPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
