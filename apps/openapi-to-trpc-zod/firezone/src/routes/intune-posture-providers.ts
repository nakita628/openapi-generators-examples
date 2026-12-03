import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const intunePostureProvidersRouter = t.router({
  getIntunePostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IntunePostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntunePostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        intune_posture_provider: z.strictObject({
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
              examples: ['Microsoft Intune'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntunePostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntunePostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        intune_posture_provider: z.strictObject({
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
              examples: ['Microsoft Intune'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntunePostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(IntunePostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
