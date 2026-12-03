import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
} from '../components'

export const getDefenderPostureProvidersId = os
  .route({
    method: 'GET',
    path: '/defender_posture_providers/{id}',
    tags: ['Defender Posture Providers'],
    summary: 'Show a Defender posture provider',
    successDescription: 'Defender posture provider response',
  })
  .input(v.object({ id: v.string() }))
  .output(DefenderPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDefenderPostureProvidersId = os
  .route({
    method: 'PUT',
    path: '/defender_posture_providers/{id}',
    tags: ['Defender Posture Providers'],
    summary: 'Update a Defender posture provider',
    description:
      'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Defender posture provider response',
  })
  .input(
    v.object({
      id: v.string(),
      defender_posture_provider: v.partial(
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
            v.metadata({ examples: ['Microsoft Defender for Endpoint'] }),
          ),
        }),
      ),
    }),
  )
  .output(DefenderPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDefenderPostureProvidersId = os
  .route({
    method: 'DELETE',
    path: '/defender_posture_providers/{id}',
    tags: ['Defender Posture Providers'],
    summary: 'Delete a Defender posture provider',
    description:
      'Deletes a Defender posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Defender\nprovider is left, `defender.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
    successDescription: 'Defender posture provider response',
  })
  .input(v.object({ id: v.string() }))
  .output(DefenderPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDefenderPostureProvidersId = os
  .route({
    method: 'PATCH',
    path: '/defender_posture_providers/{id}',
    tags: ['Defender Posture Providers'],
    summary: 'Update a Defender posture provider',
    description:
      'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
    successDescription: 'Defender posture provider response',
  })
  .input(
    v.object({
      id: v.string(),
      defender_posture_provider: v.partial(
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
            v.metadata({ examples: ['Microsoft Defender for Endpoint'] }),
          ),
        }),
      ),
    }),
  )
  .output(DefenderPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDefenderPostureProviders = os
  .route({
    method: 'GET',
    path: '/defender_posture_providers',
    tags: ['Defender Posture Providers'],
    summary: 'List Defender posture providers',
    successDescription: 'Defender posture provider response',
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
  .output(DefenderPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
