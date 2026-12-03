import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const santaPostureProvidersRouter = t.router({
  getSantaPostureProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(SantaPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSantaPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SantaPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSantaPostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        santa_posture_provider: v.partial(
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
              v.metadata({ examples: ['Santa'] }),
            ),
          }),
        ),
      }),
    )
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSantaPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSantaPostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        santa_posture_provider: v.partial(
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
              v.metadata({ examples: ['Santa'] }),
            ),
          }),
        ),
      }),
    )
    .output(SantaPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
