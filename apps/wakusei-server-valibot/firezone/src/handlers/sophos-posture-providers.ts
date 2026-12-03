import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      sophos_posture_provider: v.partial(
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
            v.metadata({ examples: ['Sophos XDR'] }),
          ),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      sophos_posture_provider: v.partial(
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
            v.metadata({ examples: ['Sophos XDR'] }),
          ),
        }),
      ),
    }),
  )
  .output(SophosPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
