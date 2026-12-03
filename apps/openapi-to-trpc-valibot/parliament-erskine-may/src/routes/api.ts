import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ErskineMayChapterOverviewSchema,
  ErskineMayIndexTermSchema,
  ErskineMayIndexTermSearchResultErskineMaySearchSchema,
  ErskineMayParagraphSearchResultErskineMaySearchSchema,
  ErskineMayPartSchema,
  ErskineMaySectionDetailSchema,
  ErskineMaySectionOverviewSchema,
  ErskineMaySectionSearchResultErskineMaySearchSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiChapterChapterNumber: t.procedure
    .input(
      v.object({
        chapterNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ErskineMayChapterOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermBrowse: t.procedure
    .input(
      v.object({
        startLetter: v.optional(v.string()),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        take: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermIndexTermId: t.procedure
    .input(
      v.object({
        indexTermId: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ErskineMayIndexTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPart: t.procedure.output(v.array(ErskineMayPartSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartPartNumber: t.procedure
    .input(
      v.object({
        partNumber: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(ErskineMayPartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchIndexTermSearchResultsSearchTerm: t.procedure
    .input(
      v.object({
        searchTerm: v.string(),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        take: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphReference: t.procedure
    .input(v.object({ reference: v.string() }))
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphSearchResultsSearchTerm: t.procedure
    .input(
      v.object({
        searchTerm: v.string(),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        take: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(ErskineMayParagraphSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSectionSearchResultsSearchTerm: t.procedure
    .input(
      v.object({
        searchTerm: v.string(),
        skip: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          0,
        ),
        take: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(ErskineMaySectionSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionId: t.procedure
    .input(
      v.object({
        sectionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ErskineMaySectionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionIdStep: t.procedure
    .input(
      v.object({
        sectionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        step: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
