import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const santaPostureProvidersRouter = t.router({
  getSantaPostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SantaPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SantaPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSantaPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSantaPostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSantaPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
