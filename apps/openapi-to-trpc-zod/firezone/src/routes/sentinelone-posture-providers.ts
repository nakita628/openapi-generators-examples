import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sentinelonePostureProvidersRouter = t.router({
  getSentinelonePostureProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(SentinelOnePostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentinelonePostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SentinelOnePostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSentinelonePostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        sentinelone_posture_provider: z.strictObject({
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
              examples: ['SentinelOne'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentinelonePostureProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSentinelonePostureProvidersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        sentinelone_posture_provider: z.strictObject({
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
              examples: ['SentinelOne'],
            })
            .exactOptional(),
        }),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
