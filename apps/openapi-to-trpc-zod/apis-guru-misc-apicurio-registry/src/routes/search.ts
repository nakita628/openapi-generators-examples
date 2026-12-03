import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArtifactSearchResultsSchema,
  ArtifactTypeSchema,
  SortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArtifacts: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        order: SortOrderSchema.exactOptional(),
        orderby: SortBySchema.exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        properties: z.array(z.string()).exactOptional(),
        description: z.string().exactOptional(),
        group: z.string().exactOptional(),
        globalId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        contentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchArtifacts: t.procedure
    .input(
      z.object({
        canonical: z.boolean().exactOptional(),
        artifactType: ArtifactTypeSchema.exactOptional(),
        offset: z.int().default(0).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
        orderby: z.enum(['name', 'createdOn']).exactOptional(),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
