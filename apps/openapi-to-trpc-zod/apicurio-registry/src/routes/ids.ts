import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArtifactReferenceSchema, ReferenceTypeSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIdsGlobalIdsGlobalId: t.procedure
    .input(
      z.object({
        globalId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        dereference: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentHashesContentHashReferences: t.procedure
    .input(z.object({ contentHash: z.string() }))
    .output(z.array(ArtifactReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentIdsContentIdReferences: t.procedure
    .input(
      z.object({
        contentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(ArtifactReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsGlobalIdsGlobalIdReferences: t.procedure
    .input(
      z.object({
        globalId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        refType: ReferenceTypeSchema.exactOptional(),
      }),
    )
    .output(z.array(ArtifactReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentIdsContentId: t.procedure
    .input(
      z.object({
        contentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIdsContentHashesContentHash: t.procedure
    .input(z.object({ contentHash: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
