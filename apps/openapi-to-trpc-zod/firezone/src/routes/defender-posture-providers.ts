import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defenderPostureProvidersRouter = t.router({
  getDefenderPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DefenderPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDefenderPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DefenderPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDefenderPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderPostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(DefenderPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
