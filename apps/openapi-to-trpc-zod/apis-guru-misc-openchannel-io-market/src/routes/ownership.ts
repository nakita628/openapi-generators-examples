import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ownershipRouter = t.router({
  getOwnership: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipInstall: t.procedure
    .input(
      z.object({
        appId: z.string(),
        userId: z.string(),
        modelId: z.string().exactOptional(),
        model: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipUninstallOwnershipId: t.procedure
    .input(
      z.object({
        ownershipId: z.string(),
        userId: z.string(),
        cancelOwnership: z.boolean().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnershipOwnershipId: t.procedure.input(z.object({ ownershipId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOwnershipOwnershipId: t.procedure
    .input(
      z.object({
        ownershipId: z.string(),
        customData: z.string().exactOptional(),
        expires: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnershipOwnershipId: t.procedure
    .input(
      z.object({
        ownershipId: z.string(),
        customData: z.string().exactOptional(),
        expires: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
