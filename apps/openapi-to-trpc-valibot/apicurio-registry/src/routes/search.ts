import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        name: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        order: v.optional(SortOrderSchema),
        orderby: v.optional(SortBySchema),
        labels: v.optional(v.array(v.string())),
        properties: v.optional(v.array(v.string())),
        description: v.optional(v.string()),
        group: v.optional(v.string()),
        globalId: v.optional(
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
        contentId: v.optional(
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
    .output(ArtifactSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSearchArtifacts: t.procedure
    .input(
      v.object({
        canonical: v.optional(v.boolean()),
        artifactType: v.optional(ArtifactTypeSchema),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        order: v.optional(v.picklist(['asc', 'desc'])),
        orderby: v.optional(v.picklist(['name', 'createdOn'])),
      }),
    )
    .output(ArtifactSearchResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
