import * as v from 'valibot'

export const DirectionSchema = v.pipe(
  v.picklist(['LTR', 'RTL']),
  v.description('Writing direction of the text'),
)

export type DirectionSchema = v.InferOutput<typeof DirectionSchema>

export const Sha1Schema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/)),
  v.description('SHA-1 checksum of a JSON file, as 40 lowercase hexadecimal characters'),
)

export type Sha1Schema = v.InferOutput<typeof Sha1Schema>

export const Sha1FileSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-f]{40}\s*$/)),
  v.description(
    'The content of a .sha file: the SHA-1 checksum of the JSON file with the same name, as 40 lowercase hexadecimal characters followed by a newline',
  ),
)

export type Sha1FileSchema = v.InferOutput<typeof Sha1FileSchema>

export const TabSeparatedIndexSchema = v.pipe(
  v.string(),
  v.description(
    'The content of a .txt index file: a header line starting with # that names the columns, then one tab-separated line per file',
  ),
)

export type TabSeparatedIndexSchema = v.InferOutput<typeof TabSeparatedIndexSchema>

export const VerseSchema = v.pipe(
  v.object({
    chapter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Chapter number'),
    ),
    verse: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Verse number')),
    name: v.pipe(v.string(), v.description('Name of the verse, as book name, chapter and verse')),
    text: v.pipe(v.string(), v.description('Text of the verse')),
  }),
  v.description('One verse'),
)

export type VerseSchema = v.InferOutput<typeof VerseSchema>

export const BookChapterSchema = v.pipe(
  v.object({
    chapter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Chapter number'),
    ),
    name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
    verses: v.pipe(v.array(VerseSchema), v.description('Verses of the chapter')),
  }),
  v.description('One chapter with its verses'),
)

export type BookChapterSchema = v.InferOutput<typeof BookChapterSchema>

export const TranslationBookSchema = v.pipe(
  v.object({
    nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
    name: v.pipe(v.string(), v.description('Name of the book in the translation')),
    chapters: v.pipe(v.array(BookChapterSchema), v.description('Chapters of the book')),
  }),
  v.description('One book with its chapters'),
)

export type TranslationBookSchema = v.InferOutput<typeof TranslationBookSchema>

export const TranslationSchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of the translation from the source module'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    books: v.pipe(v.array(TranslationBookSchema), v.description('Books of the translation')),
    distribution_lcsh: v.pipe(
      v.string(),
      v.description('Library of Congress subject heading of the source module'),
    ),
    distribution_version: v.pipe(v.string(), v.description('Version of the source module')),
    distribution_version_date: v.pipe(
      v.string(),
      v.description('Date of the source module version'),
    ),
    distribution_abbreviation: v.pipe(
      v.string(),
      v.description('Abbreviation of the source module'),
    ),
    distribution_about: v.pipe(v.string(), v.description('About text of the source module')),
    distribution_license: v.pipe(
      v.string(),
      v.description('Distribution license of the source module text'),
    ),
    distribution_sourcetype: v.pipe(
      v.string(),
      v.description('Markup type of the source module text'),
    ),
    distribution_source: v.pipe(v.string(), v.description('Origin of the source module text')),
    distribution_versification: v.pipe(
      v.string(),
      v.description('Versification of the source module'),
    ),
    distribution_history: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Change history of the source module, keyed by history entry'),
    ),
  }),
  v.description('A complete translation file'),
)

export type TranslationSchema = v.InferOutput<typeof TranslationSchema>

export const TranslationSummarySchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description of the translation from the source module'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    distribution_lcsh: v.pipe(
      v.string(),
      v.description('Library of Congress subject heading of the source module'),
    ),
    distribution_version: v.pipe(v.string(), v.description('Version of the source module')),
    distribution_version_date: v.pipe(
      v.string(),
      v.description('Date of the source module version'),
    ),
    distribution_abbreviation: v.pipe(
      v.string(),
      v.description('Abbreviation of the source module'),
    ),
    distribution_about: v.pipe(v.string(), v.description('About text of the source module')),
    distribution_license: v.pipe(
      v.string(),
      v.description('Distribution license of the source module text'),
    ),
    distribution_sourcetype: v.pipe(
      v.string(),
      v.description('Markup type of the source module text'),
    ),
    distribution_source: v.pipe(v.string(), v.description('Origin of the source module text')),
    distribution_versification: v.pipe(
      v.string(),
      v.description('Versification of the source module'),
    ),
    distribution_history: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Change history of the source module, keyed by history entry'),
    ),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the translation file')),
    sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the translation file')),
  }),
  v.description(
    'A translation as listed in translations.json (the translation file without its books)',
  ),
)

export type TranslationSummarySchema = v.InferOutput<typeof TranslationSummarySchema>

export const TranslationIndexSchema = v.pipe(
  v.pipe(
    v.record(v.string(), TranslationSummarySchema),
    v.check((input) => Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key))),
  ),
  v.description('Every translation in the tree, keyed by abbreviation'),
)

export type TranslationIndexSchema = v.InferOutput<typeof TranslationIndexSchema>

export const BookSchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
    name: v.pipe(v.string(), v.description('Name of the book in the translation')),
    chapters: v.pipe(v.array(BookChapterSchema), v.description('Chapters of the book')),
  }),
  v.description('A complete book file'),
)

export type BookSchema = v.InferOutput<typeof BookSchema>

export const BookSummarySchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
    name: v.pipe(v.string(), v.description('Name of the book in the translation')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the book file')),
    sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the book file')),
  }),
  v.description('A book as listed in books.json (the book file without its chapters)'),
)

export type BookSummarySchema = v.InferOutput<typeof BookSummarySchema>

export const BookIndexSchema = v.pipe(
  v.pipe(
    v.record(v.string(), BookSummarySchema),
    v.check((input) => Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key))),
  ),
  v.description('Every book of a translation, keyed by book number'),
)

export type BookIndexSchema = v.InferOutput<typeof BookIndexSchema>

export const ChapterSchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    book_nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
    book_name: v.pipe(v.string(), v.description('Name of the book in the translation')),
    chapter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Chapter number'),
    ),
    name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
    verses: v.pipe(v.array(VerseSchema), v.description('Verses of the chapter')),
  }),
  v.description('A complete chapter file'),
)

export type ChapterSchema = v.InferOutput<typeof ChapterSchema>

export const ChapterSummarySchema = v.pipe(
  v.object({
    translation: v.pipe(v.string(), v.description('Name of the translation')),
    abbreviation: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]+$/)),
      v.description('Abbreviation of the translation, used as its file and folder name'),
    ),
    lang: v.pipe(v.string(), v.description('Language code of the translation')),
    language: v.pipe(v.string(), v.description('Name of the language in English')),
    direction: DirectionSchema,
    encoding: v.pipe(v.string(), v.description('Character encoding of the source module')),
    book_nr: v.pipe(v.pipe(v.number(), v.integer(), v.minValue(1)), v.description('Book number')),
    book_name: v.pipe(v.string(), v.description('Name of the book in the translation')),
    chapter: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('Chapter number'),
    ),
    name: v.pipe(v.string(), v.description('Name of the chapter, as book name and chapter')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('Address of the chapter file')),
    sha: v.pipe(Sha1Schema, v.description('SHA-1 checksum of the chapter file')),
  }),
  v.description('A chapter as listed in chapters.json (the chapter file without its verses)'),
)

export type ChapterSummarySchema = v.InferOutput<typeof ChapterSummarySchema>

export const ChapterIndexSchema = v.pipe(
  v.pipe(
    v.record(v.string(), ChapterSummarySchema),
    v.check((input) => Object.keys(input).every((key) => new RegExp('^[0-9]+$').test(key))),
  ),
  v.description('Every chapter of a book, keyed by chapter number'),
)

export type ChapterIndexSchema = v.InferOutput<typeof ChapterIndexSchema>

export const ChecksumIndexSchema = v.pipe(
  v.pipe(
    v.record(v.string(), Sha1Schema),
    v.check((input) => Object.keys(input).every((key) => new RegExp('^[a-z0-9]+$').test(key))),
  ),
  v.description(
    'The SHA-1 checksum of every JSON file at this level, keyed by file name without extension',
  ),
)

export type ChecksumIndexSchema = v.InferOutput<typeof ChecksumIndexSchema>
