import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      iru_posture_provider: z.strictObject({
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
            examples: ['Iru'],
          })
          .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      iru_posture_provider: z.strictObject({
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
            examples: ['Iru'],
          })
          .exactOptional(),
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
  .output(IruPostureProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
