import * as z from 'zod'

export const DirectionSchema = z
  .enum(['LTR', 'RTL'])
  .meta({ description: 'Writing direction of the text' })

export type DirectionSchema = z.infer<typeof DirectionSchema>

export const Sha1Schema = z
  .string()
  .regex(/^[0-9a-f]{40}$/)
  .meta({ description: 'SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters' })

export type Sha1Schema = z.infer<typeof Sha1Schema>

export const Sha1FileSchema = z
  .string()
  .regex(/^[0-9a-f]{40}\s*$/)
  .meta({
    description:
      'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
  })

export type Sha1FileSchema = z.infer<typeof Sha1FileSchema>

export const TabSeparatedIndexSchema = z
  .string()
  .meta({
    description:
      'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
  })

export type TabSeparatedIndexSchema = z.infer<typeof TabSeparatedIndexSchema>

export const VerseSchema = z
  .object({
    chapter: z.int().min(1).meta({ description: 'Chapter number' }),
    verse: z.int().min(1).meta({ description: 'Verse number' }),
    name: z.string().meta({ description: 'Name of the verse, as book name, chapter and verse' }),
    text: z.string().meta({ description: 'Text of the verse' }),
  })
  .meta({ description: 'One verse' })

export type VerseSchema = z.infer<typeof VerseSchema>

export const BookChapterSchema = z
  .object({
    chapter: z.int().min(1).meta({ description: 'Chapter number' }),
    name: z.string().meta({ description: 'Name of the chapter, as book name and chapter' }),
    verses: z.array(VerseSchema).meta({ description: 'Verses of the chapter' }),
  })
  .meta({ description: 'One chapter with its verses' })

export type BookChapterSchema = z.infer<typeof BookChapterSchema>

export const TranslationBookSchema = z
  .object({
    nr: z.int().min(1).meta({ description: 'Book number' }),
    name: z.string().meta({ description: 'Name of the book in the translation' }),
    chapters: z.array(BookChapterSchema).meta({ description: 'Chapters of the book' }),
  })
  .meta({ description: 'One book with its chapters' })

export type TranslationBookSchema = z.infer<typeof TranslationBookSchema>

export const TranslationSchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    description: z
      .string()
      .meta({ description: 'Description of the translation from the source module' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    books: z.array(TranslationBookSchema).meta({ description: 'Books of the translation' }),
    distribution_lcsh: z
      .string()
      .meta({ description: 'Library of Congress subject heading of the source module' }),
    distribution_version: z.string().meta({ description: 'Version of the source module' }),
    distribution_version_date: z
      .string()
      .meta({ description: 'Date of the source module version' }),
    distribution_abbreviation: z
      .string()
      .meta({ description: 'Abbreviation of the source module' }),
    distribution_about: z.string().meta({ description: 'About text of the source module' }),
    distribution_license: z
      .string()
      .meta({ description: 'Distribution license of the source module text' }),
    distribution_sourcetype: z
      .string()
      .meta({ description: 'Markup type of the source module text' }),
    distribution_source: z.string().meta({ description: 'Origin of the source module text' }),
    distribution_versification: z
      .string()
      .meta({ description: 'Versification of the source module' }),
    distribution_history: z
      .record(z.string(), z.string())
      .meta({ description: 'Change history of the source module, keyed by history entry' }),
  })
  .meta({ description: 'A complete translation file' })

export type TranslationSchema = z.infer<typeof TranslationSchema>

export const TranslationSummarySchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    description: z
      .string()
      .meta({ description: 'Description of the translation from the source module' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    distribution_lcsh: z
      .string()
      .meta({ description: 'Library of Congress subject heading of the source module' }),
    distribution_version: z.string().meta({ description: 'Version of the source module' }),
    distribution_version_date: z
      .string()
      .meta({ description: 'Date of the source module version' }),
    distribution_abbreviation: z
      .string()
      .meta({ description: 'Abbreviation of the source module' }),
    distribution_about: z.string().meta({ description: 'About text of the source module' }),
    distribution_license: z
      .string()
      .meta({ description: 'Distribution license of the source module text' }),
    distribution_sourcetype: z
      .string()
      .meta({ description: 'Markup type of the source module text' }),
    distribution_source: z.string().meta({ description: 'Origin of the source module text' }),
    distribution_versification: z
      .string()
      .meta({ description: 'Versification of the source module' }),
    distribution_history: z
      .record(z.string(), z.string())
      .meta({ description: 'Change history of the source module, keyed by history entry' }),
    url: z.url().meta({ description: 'Address of the translation file' }),
    sha: Sha1Schema.meta({ description: 'SHA-1 checksum of the translation file' }),
  })
  .meta({
    description:
      'A translation as listed in translations.json (the translation file without its books)',
  })

export type TranslationSummarySchema = z.infer<typeof TranslationSummarySchema>

export const TranslationIndexSchema = z
  .record(z.string(), TranslationSummarySchema)
  .refine((val) => Object.keys(val).every((key) => new RegExp('^[a-z0-9]+$').test(key)))
  .meta({ description: 'Every translation in the tree, keyed by abbreviation' })

export type TranslationIndexSchema = z.infer<typeof TranslationIndexSchema>

export const BookSchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    nr: z.int().min(1).meta({ description: 'Book number' }),
    name: z.string().meta({ description: 'Name of the book in the translation' }),
    chapters: z.array(BookChapterSchema).meta({ description: 'Chapters of the book' }),
  })
  .meta({ description: 'A complete book file' })

export type BookSchema = z.infer<typeof BookSchema>

export const BookSummarySchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    nr: z.int().min(1).meta({ description: 'Book number' }),
    name: z.string().meta({ description: 'Name of the book in the translation' }),
    url: z.url().meta({ description: 'Address of the book file' }),
    sha: Sha1Schema.meta({ description: 'SHA-1 checksum of the book file' }),
  })
  .meta({ description: 'A book as listed in books.json (the book file without its chapters)' })

export type BookSummarySchema = z.infer<typeof BookSummarySchema>

export const BookIndexSchema = z
  .record(z.string(), BookSummarySchema)
  .refine((val) => Object.keys(val).every((key) => new RegExp('^[0-9]+$').test(key)))
  .meta({ description: 'Every book of a translation, keyed by book number' })

export type BookIndexSchema = z.infer<typeof BookIndexSchema>

export const ChapterSchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    book_nr: z.int().min(1).meta({ description: 'Book number' }),
    book_name: z.string().meta({ description: 'Name of the book in the translation' }),
    chapter: z.int().min(1).meta({ description: 'Chapter number' }),
    name: z.string().meta({ description: 'Name of the chapter, as book name and chapter' }),
    verses: z.array(VerseSchema).meta({ description: 'Verses of the chapter' }),
  })
  .meta({ description: 'A complete chapter file' })

export type ChapterSchema = z.infer<typeof ChapterSchema>

export const ChapterSummarySchema = z
  .object({
    translation: z.string().meta({ description: 'Name of the translation' }),
    abbreviation: z
      .string()
      .regex(/^[a-z0-9]+$/)
      .meta({ description: 'Abbreviation of the translation, used as its file and folder name' }),
    lang: z.string().meta({ description: 'Language code of the translation' }),
    language: z.string().meta({ description: 'Name of the language in English' }),
    direction: DirectionSchema,
    encoding: z.string().meta({ description: 'Character encoding of the source module' }),
    book_nr: z.int().min(1).meta({ description: 'Book number' }),
    book_name: z.string().meta({ description: 'Name of the book in the translation' }),
    chapter: z.int().min(1).meta({ description: 'Chapter number' }),
    name: z.string().meta({ description: 'Name of the chapter, as book name and chapter' }),
    url: z.url().meta({ description: 'Address of the chapter file' }),
    sha: Sha1Schema.meta({ description: 'SHA-1 checksum of the chapter file' }),
  })
  .meta({
    description: 'A chapter as listed in chapters.json (the chapter file without its verses)',
  })

export type ChapterSummarySchema = z.infer<typeof ChapterSummarySchema>

export const ChapterIndexSchema = z
  .record(z.string(), ChapterSummarySchema)
  .refine((val) => Object.keys(val).every((key) => new RegExp('^[0-9]+$').test(key)))
  .meta({ description: 'Every chapter of a book, keyed by chapter number' })

export type ChapterIndexSchema = z.infer<typeof ChapterIndexSchema>

export const ChecksumIndexSchema = z
  .record(z.string(), Sha1Schema)
  .refine((val) => Object.keys(val).every((key) => new RegExp('^[a-z0-9]+$').test(key)))
  .meta({
    description:
      'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
  })

export type ChecksumIndexSchema = z.infer<typeof ChecksumIndexSchema>
