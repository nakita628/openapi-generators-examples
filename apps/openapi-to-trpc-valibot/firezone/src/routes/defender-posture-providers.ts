import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const defenderPostureProvidersRouter = t.router({
  getDefenderPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DefenderPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDefenderPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DefenderPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDefenderPostureProvidersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDefenderPostureProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(DefenderPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
