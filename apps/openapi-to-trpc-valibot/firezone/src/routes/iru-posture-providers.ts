import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const iruPostureProvidersRouter = t.router({
  getIruPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IruPostureProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIruPostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        iru_posture_provider: v.partial(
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
              v.metadata({ examples: ['Iru'] }),
            ),
          }),
        ),
      }),
    )
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIruPostureProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIruPostureProvidersId: t.procedure
    .input(
      v.object({
        id: v.string(),
        iru_posture_provider: v.partial(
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
              v.metadata({ examples: ['Iru'] }),
            ),
          }),
        ),
      }),
    )
    .output(IruPostureProviderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIruPostureProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
        }),
      ),
    )
    .output(IruPostureProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
