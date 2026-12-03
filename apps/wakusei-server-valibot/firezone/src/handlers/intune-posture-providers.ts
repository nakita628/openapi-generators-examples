import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      intune_posture_provider: v.partial(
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
            v.metadata({ examples: ['Microsoft Intune'] }),
          ),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      intune_posture_provider: v.partial(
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
            v.metadata({ examples: ['Microsoft Intune'] }),
          ),
        }),
      ),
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
  .output(IntunePostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
