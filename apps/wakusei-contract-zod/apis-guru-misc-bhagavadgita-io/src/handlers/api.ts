import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1Chapters = os.getApiV1Chapters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ChaptersChapterNumber = os.getApiV1ChaptersChapterNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ChaptersChapterNumberVerses = os.getApiV1ChaptersChapterNumberVerses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1ChaptersChapterNumberVersesVerseNumber =
  os.getApiV1ChaptersChapterNumberVersesVerseNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Verses = os.getApiV1Verses.handler(async ({ input }) => { throw new Error('Not implemented') })
