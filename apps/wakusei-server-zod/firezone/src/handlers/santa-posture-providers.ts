import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      santa_posture_provider: z.strictObject({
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
            examples: ['Santa'],
          })
          .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      santa_posture_provider: z.strictObject({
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
            examples: ['Santa'],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(SantaPostureProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
