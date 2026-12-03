import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Chapters: t.procedure
    .input(v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }))
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumber: t.procedure
    .input(
      v.object({
        access_token: v.string(),
        chapter_number: v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        language: v.optional(v.literal('hi')),
      }),
    )
    .output(ChapterSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVerses: t.procedure
    .input(
      v.object({
        access_token: v.string(),
        chapter_number: v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        language: v.optional(v.literal('hi')),
      }),
    )
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ChaptersChapterNumberVersesVerseNumber: t.procedure
    .input(
      v.object({
        access_token: v.string(),
        chapter_number: v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        verse_number: v.optional(v.union([v.literal(1), v.literal(2), v.literal(3)]), 1),
        language: v.optional(v.literal('hi')),
      }),
    )
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Verses: t.procedure
    .input(v.object({ access_token: v.string(), language: v.optional(v.literal('hi')) }))
    .output(VerseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
