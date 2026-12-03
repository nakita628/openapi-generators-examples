import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ chapterNumber: z.int32() }))
    .output(ErskineMayChapterOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermBrowse: t.procedure
    .input(
      z.object({
        startLetter: z.string().exactOptional(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIndexTermIndexTermId: t.procedure
    .input(z.object({ indexTermId: z.int32() }))
    .output(ErskineMayIndexTermSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPart: t.procedure.output(z.array(ErskineMayPartSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPartPartNumber: t.procedure
    .input(z.object({ partNumber: z.int32() }))
    .output(ErskineMayPartSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchIndexTermSearchResultsSearchTerm: t.procedure
    .input(
      z.object({
        searchTerm: z.string(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(ErskineMayIndexTermSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphReference: t.procedure
    .input(z.object({ reference: z.string() }))
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchParagraphSearchResultsSearchTerm: t.procedure
    .input(
      z.object({
        searchTerm: z.string(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(ErskineMayParagraphSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSearchSectionSearchResultsSearchTerm: t.procedure
    .input(
      z.object({
        searchTerm: z.string(),
        skip: z.int32().default(0).exactOptional(),
        take: z.int32().default(20).exactOptional(),
      }),
    )
    .output(ErskineMaySectionSearchResultErskineMaySearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionId: t.procedure
    .input(z.object({ sectionId: z.int32() }))
    .output(ErskineMaySectionDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSectionSectionIdStep: t.procedure
    .input(z.object({ sectionId: z.int32(), step: z.int32() }))
    .output(ErskineMaySectionOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
