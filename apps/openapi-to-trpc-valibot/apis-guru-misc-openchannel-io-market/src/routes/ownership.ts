import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ownershipRouter = t.router({
  getOwnership: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipInstall: t.procedure
    .input(
      v.object({
        appId: v.string(),
        userId: v.string(),
        modelId: v.optional(v.string()),
        model: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipUninstallOwnershipId: t.procedure
    .input(
      v.object({
        ownershipId: v.string(),
        userId: v.string(),
        cancelOwnership: v.optional(v.boolean()),
        customData: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnershipOwnershipId: t.procedure.input(v.object({ ownershipId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOwnershipOwnershipId: t.procedure
    .input(
      v.object({
        ownershipId: v.string(),
        customData: v.optional(v.string()),
        expires: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnershipOwnershipId: t.procedure
    .input(
      v.object({
        ownershipId: v.string(),
        customData: v.optional(v.string()),
        expires: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
