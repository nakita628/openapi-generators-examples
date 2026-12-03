import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SophosPostureProviderListResponseSchema,
  SophosPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sophosPostureProvidersRouter = t.router({
  getSophosPostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SophosPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSophosPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SophosPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSophosPostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        sophos_posture_provider: z.strictObject({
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
              examples: ['Sophos XDR'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSophosPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSophosPostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        sophos_posture_provider: z.strictObject({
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
              examples: ['Sophos XDR'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SophosPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
