import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      defender_posture_provider: z.strictObject({
        is_disabled: z
          .boolean()
          .meta({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Microsoft Defender for Endpoint'],
          })
          .exactOptional(),
      }),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      defender_posture_provider: z.strictObject({
        is_disabled: z
          .boolean()
          .meta({
            description:
              'Whether the provider is disabled. A provider can be enabled only while it is verified.',
            examples: [false],
          })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description: "Name shown to admins, unique across the account's posture providers",
            examples: ['Microsoft Defender for Endpoint'],
          })
          .exactOptional(),
      }),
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(DefenderPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
