import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const intunePostureProvidersRouter = t.router({
  getIntunePostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IntunePostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIntunePostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        intune_posture_provider: v.partial(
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
              v.metadata({ examples: ['Microsoft Intune'] }),
            ),
          }),
        ),
      }),
    )
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntunePostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntunePostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        intune_posture_provider: v.partial(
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
              v.metadata({ examples: ['Microsoft Intune'] }),
            ),
          }),
        ),
      }),
    )
    .output(IntunePostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntunePostureProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(IntunePostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
