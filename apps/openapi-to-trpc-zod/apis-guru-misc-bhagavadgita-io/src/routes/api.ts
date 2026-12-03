import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Chapters: t.procedure
    .input(z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }))
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumber: t.procedure
    .input(
      z.object({
        access_token: z.string(),
        chapter_number: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
        language: z.literal('hi').exactOptional(),
      }),
    )
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVerses: t.procedure
    .input(
      z.object({
        access_token: z.string(),
        chapter_number: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
        language: z.literal('hi').exactOptional(),
      }),
    )
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVersesVerseNumber: t.procedure
    .input(
      z.object({
        access_token: z.string(),
        chapter_number: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
        verse_number: z.union([z.literal(1), z.literal(2), z.literal(3)]).default(1),
        language: z.literal('hi').exactOptional(),
      }),
    )
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Verses: t.procedure
    .input(z.object({ access_token: z.string(), language: z.literal('hi').exactOptional() }))
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
