import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sentinelonePostureProvidersRouter = t.router({
  getSentinelonePostureProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(SentinelOnePostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentinelonePostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SentinelOnePostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSentinelonePostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        sentinelone_posture_provider: v.partial(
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
              v.metadata({ examples: ['SentinelOne'] }),
            ),
          }),
        ),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSentinelonePostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSentinelonePostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        sentinelone_posture_provider: v.partial(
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
              v.metadata({ examples: ['SentinelOne'] }),
            ),
          }),
        ),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
