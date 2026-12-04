import { type, scope } from 'arktype'

export const MonitorTypesSchema = type(
  "'all' | 'future' | 'missing' | 'existing' | 'latest' | 'first' | 'none' | 'unknown'",
)

export type MonitorTypesSchema = typeof MonitorTypesSchema.infer

export const AddAuthorOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'booksToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  'searchForMissingBooks?': 'boolean',
  '+': 'reject',
})

export type AddAuthorOptionsSchema = typeof AddAuthorOptionsSchema.infer

export const BookAddTypeSchema = type("'automatic' | 'manual'")

export type BookAddTypeSchema = typeof BookAddTypeSchema.infer

export const AddBookOptionsSchema = type({
  'addType?': BookAddTypeSchema,
  'searchForNewBook?': 'boolean',
  '+': 'reject',
})

export type AddBookOptionsSchema = typeof AddBookOptionsSchema.infer

export const AllowFingerprintingSchema = type("'never' | 'newFiles' | 'allFiles'")

export type AllowFingerprintingSchema = typeof AllowFingerprintingSchema.infer

export const ApiInfoResourceSchema = type({
  'current?': 'string | null',
  'deprecated?': 'string[] | null',
  '+': 'reject',
})

export type ApiInfoResourceSchema = typeof ApiInfoResourceSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTagsSchema = typeof ApplyTagsSchema.infer

export const AuthenticationRequiredTypeSchema = type("'enabled' | 'disabledForLocalAddresses'")

export type AuthenticationRequiredTypeSchema = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'")

export type AuthenticationTypeSchema = typeof AuthenticationTypeSchema.infer

export const NewItemMonitorTypesSchema = type("'all' | 'none' | 'new'")

export type NewItemMonitorTypesSchema = typeof NewItemMonitorTypesSchema.infer

export const AuthorStatusTypeSchema = type("'continuing' | 'ended'")

export type AuthorStatusTypeSchema = typeof AuthorStatusTypeSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'cover' | 'disc' | 'logo' | 'clearlogo'",
)

export type MediaCoverTypesSchema = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'url?': 'string | null',
  'coverType?': MediaCoverTypesSchema,
  'extension?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
})

export type MediaCoverSchema = typeof MediaCoverSchema.infer

export const LinksSchema = type({
  'url?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type LinksSchema = typeof LinksSchema.infer

export const RatingsSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  'popularity?': 'number',
  '+': 'reject',
})

export type RatingsSchema = typeof RatingsSchema.infer

export const AuthorMetadataSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignAuthorId?': 'string | null',
  'titleSlug?': 'string | null',
  'name?': 'string | null',
  'sortName?': 'string | null',
  'nameLastFirst?': 'string | null',
  'sortNameLastFirst?': 'string | null',
  'aliases?': 'string[] | null',
  'overview?': 'string | null',
  'disambiguation?': 'string | null',
  'gender?': 'string | null',
  'hometown?': 'string | null',
  'born?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'died?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': AuthorStatusTypeSchema,
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'links?': type(type(LinksSchema).array()).or('null'),
  'genres?': 'string[] | null',
  'ratings?': RatingsSchema,
  '+': 'reject',
})

export type AuthorMetadataSchema = typeof AuthorMetadataSchema.infer

export const AuthorMetadataLazyLoadedSchema = type({
  'value?': AuthorMetadataSchema,
  'isLoaded?': 'boolean',
  '+': 'reject',
})

export type AuthorMetadataLazyLoadedSchema = typeof AuthorMetadataLazyLoadedSchema.infer

export const ICustomFormatSpecificationSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'infoLink?': 'string | null',
  'implementationName?': 'string | null',
  'name?': 'string | null',
  'negate?': 'boolean',
  'required?': 'boolean',
  '+': 'reject',
})

export type ICustomFormatSpecificationSchema = typeof ICustomFormatSpecificationSchema.infer

export const CustomFormatSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean',
  'specifications?': type(type(ICustomFormatSpecificationSchema).array()).or('null'),
  '+': 'reject',
})

export type CustomFormatSchema = typeof CustomFormatSchema.infer

export const ProfileFormatItemSchema = type({
  'format?': CustomFormatSchema,
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileFormatItemSchema = typeof ProfileFormatItemSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type QualitySchema = typeof QualitySchema.infer

export const QualityProfileQualityItemSchema = scope({
  QualitySchema: QualitySchema,
  QualityProfileQualityItemSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'quality?': 'QualitySchema',
    'items?': 'QualityProfileQualityItemSchema[] | null',
    'allowed?': 'boolean',
    '+': 'reject',
  },
}).export().QualityProfileQualityItemSchema

export type QualityProfileQualityItemSchema = typeof QualityProfileQualityItemSchema.infer

export const QualityProfileSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'upgradeAllowed?': 'boolean',
  'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'formatItems?': type(type(ProfileFormatItemSchema).array()).or('null'),
  'items?': type(type(QualityProfileQualityItemSchema).array()).or('null'),
  '+': 'reject',
})

export type QualityProfileSchema = typeof QualityProfileSchema.infer

export const QualityProfileLazyLoadedSchema = type({
  'value?': QualityProfileSchema,
  'isLoaded?': 'boolean',
  '+': 'reject',
})

export type QualityProfileLazyLoadedSchema = typeof QualityProfileLazyLoadedSchema.infer

export const MetadataProfileSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'minPopularity?': 'number',
  'skipMissingDate?': 'boolean',
  'skipMissingIsbn?': 'boolean',
  'skipPartsAndSets?': 'boolean',
  'skipSeriesSecondary?': 'boolean',
  'allowedLanguages?': 'string | null',
  'minPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ignored?': 'string[] | null',
  '+': 'reject',
})

export type MetadataProfileSchema = typeof MetadataProfileSchema.infer

export const MetadataProfileLazyLoadedSchema = type({
  'value?': MetadataProfileSchema,
  'isLoaded?': 'boolean',
  '+': 'reject',
})

export type MetadataProfileLazyLoadedSchema = typeof MetadataProfileLazyLoadedSchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
})

export type RevisionSchema = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
})

export type QualityModelSchema = typeof QualityModelSchema.infer

export const IndexerFlagsSchema = type(
  "'freeleech' | 'halfleech' | 'doubleUpload' | 'internal' | 'scene' | 'freeleech75' | 'freeleech25'",
)

export type IndexerFlagsSchema = typeof IndexerFlagsSchema.infer

export const MediaInfoModelSchema = type({
  'audioFormat?': 'string | null',
  'audioBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioBits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MediaInfoModelSchema = typeof MediaInfoModelSchema.infer

export const AuthorSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().AuthorSchema

export type AuthorSchema = typeof AuthorSchema.infer

export const BookListLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().BookListLazyLoadedSchema

export type BookListLazyLoadedSchema = typeof BookListLazyLoadedSchema.infer

export const BookSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().BookSchema

export type BookSchema = typeof BookSchema.infer

export const AuthorLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().AuthorLazyLoadedSchema

export type AuthorLazyLoadedSchema = typeof AuthorLazyLoadedSchema.infer

export const EditionListLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().EditionListLazyLoadedSchema

export type EditionListLazyLoadedSchema = typeof EditionListLazyLoadedSchema.infer

export const EditionSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().EditionSchema

export type EditionSchema = typeof EditionSchema.infer

export const BookLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().BookLazyLoadedSchema

export type BookLazyLoadedSchema = typeof BookLazyLoadedSchema.infer

export const BookFileListLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().BookFileListLazyLoadedSchema

export type BookFileListLazyLoadedSchema = typeof BookFileListLazyLoadedSchema.infer

export const BookFileSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().BookFileSchema

export type BookFileSchema = typeof BookFileSchema.infer

export const EditionLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().EditionLazyLoadedSchema

export type EditionLazyLoadedSchema = typeof EditionLazyLoadedSchema.infer

export const SeriesBookLinkListLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().SeriesBookLinkListLazyLoadedSchema

export type SeriesBookLinkListLazyLoadedSchema = typeof SeriesBookLinkListLazyLoadedSchema.infer

export const SeriesBookLinkSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().SeriesBookLinkSchema

export type SeriesBookLinkSchema = typeof SeriesBookLinkSchema.infer

export const SeriesLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().SeriesLazyLoadedSchema

export type SeriesLazyLoadedSchema = typeof SeriesLazyLoadedSchema.infer

export const SeriesSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().SeriesSchema

export type SeriesSchema = typeof SeriesSchema.infer

export const SeriesListLazyLoadedSchema = scope({
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddAuthorOptionsSchema: AddAuthorOptionsSchema,
  AuthorMetadataLazyLoadedSchema: AuthorMetadataLazyLoadedSchema,
  QualityProfileLazyLoadedSchema: QualityProfileLazyLoadedSchema,
  MetadataProfileLazyLoadedSchema: MetadataProfileLazyLoadedSchema,
  LinksSchema: LinksSchema,
  RatingsSchema: RatingsSchema,
  AddBookOptionsSchema: AddBookOptionsSchema,
  MediaCoverSchema: MediaCoverSchema,
  QualityModelSchema: QualityModelSchema,
  IndexerFlagsSchema: IndexerFlagsSchema,
  MediaInfoModelSchema: MediaInfoModelSchema,
  BookLazyLoadedSchema: { 'value?': 'BookSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  EditionSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'isbn13?': 'string | null',
    'asin?': 'string | null',
    'title?': 'string | null',
    'language?': 'string | null',
    'overview?': 'string | null',
    'format?': 'string | null',
    'isEbook?': 'boolean',
    'disambiguation?': 'string | null',
    'publisher?': 'string | null',
    'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'ratings?': 'RatingsSchema',
    'monitored?': 'boolean',
    'manualAdd?': 'boolean',
    'book?': 'BookLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    '+': 'reject',
  },
  EditionLazyLoadedSchema: { 'value?': 'EditionSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  BookFileSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'path?': 'string | null',
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'dateAdded?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'originalFilePath?': 'string | null',
    'sceneName?': 'string | null',
    'releaseGroup?': 'string | null',
    'quality?': 'QualityModelSchema',
    'indexerFlags?': 'IndexerFlagsSchema',
    'mediaInfo?': 'MediaInfoModelSchema',
    'editionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'calibreId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'part?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'author?': 'AuthorLazyLoadedSchema',
    'edition?': 'EditionLazyLoadedSchema',
    'partCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
  BookFileListLazyLoadedSchema: {
    'value?': 'BookFileSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  EditionListLazyLoadedSchema: {
    'value?': 'EditionSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignSeriesId?': 'string | null',
    'title?': 'string | null',
    'description?': 'string | null',
    'numbered?': 'boolean',
    'workCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'primaryWorkCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'linkItems?': 'SeriesBookLinkListLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  SeriesLazyLoadedSchema: { 'value?': 'SeriesSchema', 'isLoaded?': 'boolean', '+': 'reject' },
  SeriesBookLinkSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'position?': 'string | null',
    'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'isPrimary?': 'boolean',
    'series?': 'SeriesLazyLoadedSchema',
    'book?': 'BookLazyLoadedSchema',
    '+': 'reject',
  },
  SeriesBookLinkListLazyLoadedSchema: {
    'value?': 'SeriesBookLinkSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  BookSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignBookId?': 'string | null',
    'foreignEditionId?': 'string | null',
    'titleSlug?': 'string | null',
    'title?': 'string | null',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'links?': 'LinksSchema[] | null',
    'genres?': 'string[] | null',
    'relatedBooks?': [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '|',
      'null',
    ],
    'ratings?': 'RatingsSchema',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'cleanTitle?': 'string | null',
    'monitored?': 'boolean',
    'anyEditionOk?': 'boolean',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddBookOptionsSchema',
    'authorMetadata?': 'AuthorMetadataLazyLoadedSchema',
    'author?': 'AuthorLazyLoadedSchema',
    'editions?': 'EditionListLazyLoadedSchema',
    'bookFiles?': 'BookFileListLazyLoadedSchema',
    'seriesLinks?': 'SeriesBookLinkListLazyLoadedSchema',
    '+': 'reject',
  },
  BookListLazyLoadedSchema: {
    'value?': 'BookSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  SeriesListLazyLoadedSchema: {
    'value?': 'SeriesSchema[] | null',
    'isLoaded?': 'boolean',
    '+': 'reject',
  },
  AuthorSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'cleanName?': 'string | null',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'lastInfoSync?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'path?': 'string | null',
    'rootFolderPath?': 'string | null',
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'addOptions?': 'AddAuthorOptionsSchema',
    'metadata?': 'AuthorMetadataLazyLoadedSchema',
    'qualityProfile?': 'QualityProfileLazyLoadedSchema',
    'metadataProfile?': 'MetadataProfileLazyLoadedSchema',
    'books?': 'BookListLazyLoadedSchema',
    'series?': 'SeriesListLazyLoadedSchema',
    'name?': 'string | null',
    'foreignAuthorId?': 'string | null',
    '+': 'reject',
  },
  AuthorLazyLoadedSchema: { 'value?': 'AuthorSchema', 'isLoaded?': 'boolean', '+': 'reject' },
}).export().SeriesListLazyLoadedSchema

export type SeriesListLazyLoadedSchema = typeof SeriesListLazyLoadedSchema.infer

export const AuthorEditorResourceSchema = type({
  'authorIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean | null',
  'monitorNewItems?': NewItemMonitorTypesSchema,
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'rootFolderPath?': 'string | null',
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'moveFiles?': 'boolean',
  'deleteFiles?': 'boolean',
  '+': 'reject',
})

export type AuthorEditorResourceSchema = typeof AuthorEditorResourceSchema.infer

export const AuthorStatisticsResourceSchema = type({
  'bookFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'availableBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentOfBooks?': 'number',
  '+': 'reject',
})

export type AuthorStatisticsResourceSchema = typeof AuthorStatisticsResourceSchema.infer

export const AuthorResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': AuthorStatusTypeSchema,
  'ended?': 'boolean',
  'authorName?': 'string | null',
  'authorNameLastFirst?': 'string | null',
  'foreignAuthorId?': 'string | null',
  'titleSlug?': 'string | null',
  'overview?': 'string | null',
  'disambiguation?': 'string | null',
  'links?': type(type(LinksSchema).array()).or('null'),
  'nextBook?': BookSchema,
  'lastBook?': BookSchema,
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'remotePoster?': 'string | null',
  'path?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean',
  'monitorNewItems?': NewItemMonitorTypesSchema,
  'rootFolderPath?': 'string | null',
  'folder?': 'string | null',
  'genres?': 'string[] | null',
  'cleanName?': 'string | null',
  'sortName?': 'string | null',
  'sortNameLastFirst?': 'string | null',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'added?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'addOptions?': AddAuthorOptionsSchema,
  'ratings?': RatingsSchema,
  'statistics?': AuthorStatisticsResourceSchema,
  '+': 'reject',
})

export type AuthorResourceSchema = typeof AuthorResourceSchema.infer

export const AuthorTitleInfoSchema = type({
  'title?': 'string | null',
  'titleWithoutYear?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type AuthorTitleInfoSchema = typeof AuthorTitleInfoSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

export type BackupTypeSchema = typeof BackupTypeSchema.infer

export const BackupResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'type?': BackupTypeSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type BackupResourceSchema = typeof BackupResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type BlocklistBulkResourceSchema = typeof BlocklistBulkResourceSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  '+': 'reject',
})

export type SelectOptionSchema = typeof SelectOptionSchema.infer

export const FieldSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'label?': 'string | null',
  'unit?': 'string | null',
  'helpText?': 'string | null',
  'helpTextWarning?': 'string | null',
  'helpLink?': 'string | null',
  'value?': 'unknown | null',
  'type?': 'string | null',
  'advanced?': 'boolean',
  'selectOptions?': type(type(SelectOptionSchema).array()).or('null'),
  'selectOptionsProviderAction?': 'string | null',
  'section?': 'string | null',
  'hidden?': 'string | null',
  'placeholder?': 'string | null',
  'isFloat?': 'boolean',
  '+': 'reject',
})

export type FieldSchema = typeof FieldSchema.infer

export const CustomFormatSpecificationSchemaSchema = scope({
  FieldSchema: FieldSchema,
  CustomFormatSpecificationSchemaSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'implementation?': 'string | null',
    'implementationName?': 'string | null',
    'infoLink?': 'string | null',
    'negate?': 'boolean',
    'required?': 'boolean',
    'fields?': 'FieldSchema[] | null',
    'presets?': 'CustomFormatSpecificationSchemaSchema[] | null',
    '+': 'reject',
  },
}).export().CustomFormatSpecificationSchemaSchema

export type CustomFormatSpecificationSchemaSchema =
  typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
})

export type CustomFormatResourceSchema = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocolSchema = typeof DownloadProtocolSchema.infer

export const BlocklistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookIds?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'sourceTitle?': 'string | null',
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'protocol?': DownloadProtocolSchema,
  'indexer?': 'string | null',
  'message?': 'string | null',
  'author?': AuthorResourceSchema,
  '+': 'reject',
})

export type BlocklistResourceSchema = typeof BlocklistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BlocklistResourcePagingResourceSchema =
  typeof BlocklistResourcePagingResourceSchema.infer

export const BookEditorResourceSchema = type({
  'bookIds?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'monitored?': 'boolean | null',
  'deleteFiles?': 'boolean | null',
  'addImportListExclusion?': 'boolean | null',
  '+': 'reject',
})

export type BookEditorResourceSchema = typeof BookEditorResourceSchema.infer

export const BookFileListResourceSchema = type({
  'bookFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  '+': 'reject',
})

export type BookFileListResourceSchema = typeof BookFileListResourceSchema.infer

export const MediaInfoResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number',
  'audioBitRate?': 'string | null',
  'audioCodec?': 'string | null',
  'audioBits?': 'string | null',
  'audioSampleRate?': 'string | null',
  '+': 'reject',
})

export type MediaInfoResourceSchema = typeof MediaInfoResourceSchema.infer

export const IsoCountrySchema = type({
  'twoLetterCode?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type IsoCountrySchema = typeof IsoCountrySchema.infer

export const ParsedTrackInfoSchema = type({
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'authors?': 'string[] | null',
  'authorTitle?': 'string | null',
  'bookTitle?': 'string | null',
  'seriesTitle?': 'string | null',
  'seriesIndex?': 'string | null',
  'isbn?': 'string | null',
  'asin?': 'string | null',
  'goodreadsId?': 'string | null',
  'authorMBId?': 'string | null',
  'bookMBId?': 'string | null',
  'releaseMBId?': 'string | null',
  'recordingMBId?': 'string | null',
  'trackMBId?': 'string | null',
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'country?': IsoCountrySchema,
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'publisher?': 'string | null',
  'label?': 'string | null',
  'source?': 'string | null',
  'catalogNumber?': 'string | null',
  'disambiguation?': 'string | null',
  'duration?': 'string',
  'quality?': QualityModelSchema,
  'mediaInfo?': MediaInfoModelSchema,
  'trackNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'language?': 'string | null',
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  '+': 'reject',
})

export type ParsedTrackInfoSchema = typeof ParsedTrackInfoSchema.infer

export const BookFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'quality?': QualityModelSchema,
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mediaInfo?': MediaInfoResourceSchema,
  'qualityCutoffNotMet?': 'boolean',
  'audioTags?': ParsedTrackInfoSchema,
  '+': 'reject',
})

export type BookFileResourceSchema = typeof BookFileResourceSchema.infer

export const BookStatisticsResourceSchema = type({
  'bookFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalBookCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentOfBooks?': 'number',
  '+': 'reject',
})

export type BookStatisticsResourceSchema = typeof BookStatisticsResourceSchema.infer

export const EditionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignEditionId?': 'string | null',
  'titleSlug?': 'string | null',
  'isbn13?': 'string | null',
  'asin?': 'string | null',
  'title?': 'string | null',
  'language?': 'string | null',
  'overview?': 'string | null',
  'format?': 'string | null',
  'isEbook?': 'boolean',
  'disambiguation?': 'string | null',
  'publisher?': 'string | null',
  'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'links?': type(type(LinksSchema).array()).or('null'),
  'ratings?': RatingsSchema,
  'monitored?': 'boolean',
  'manualAdd?': 'boolean',
  'remoteCover?': 'string | null',
  '+': 'reject',
})

export type EditionResourceSchema = typeof EditionResourceSchema.infer

export const BookResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'authorTitle?': 'string | null',
  'seriesTitle?': 'string | null',
  'disambiguation?': 'string | null',
  'overview?': 'string | null',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignBookId?': 'string | null',
  'foreignEditionId?': 'string | null',
  'titleSlug?': 'string | null',
  'monitored?': 'boolean',
  'anyEditionOk?': 'boolean',
  'ratings?': RatingsSchema,
  'releaseDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'genres?': 'string[] | null',
  'author?': AuthorResourceSchema,
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  'links?': type(type(LinksSchema).array()).or('null'),
  'statistics?': BookStatisticsResourceSchema,
  'added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'addOptions?': AddBookOptionsSchema,
  'remoteCover?': 'string | null',
  'lastSearchTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'editions?': type(type(EditionResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BookResourceSchema = typeof BookResourceSchema.infer

export const BookResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BookResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BookResourcePagingResourceSchema = typeof BookResourcePagingResourceSchema.infer

export const BooksMonitoredResourceSchema = type({
  'bookIds?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'monitored?': 'boolean',
  '+': 'reject',
})

export type BooksMonitoredResourceSchema = typeof BooksMonitoredResourceSchema.infer

export const BookshelfAuthorResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean | null',
  'books?': type(type(BookResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BookshelfAuthorResourceSchema = typeof BookshelfAuthorResourceSchema.infer

export const MonitoringOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'booksToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  '+': 'reject',
})

export type MonitoringOptionsSchema = typeof MonitoringOptionsSchema.infer

export const BookshelfResourceSchema = type({
  'authors?': type(type(BookshelfAuthorResourceSchema).array()).or('null'),
  'monitoringOptions?': MonitoringOptionsSchema,
  'monitorNewItems?': NewItemMonitorTypesSchema,
  '+': 'reject',
})

export type BookshelfResourceSchema = typeof BookshelfResourceSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationTypeSchema = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTriggerSchema = typeof CommandTriggerSchema.infer

export const CommandSchema = type({
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'completionMessage?': 'string | null',
  'requiresDiskAccess?': 'boolean',
  'isExclusive?': 'boolean',
  'isTypeExclusive?': 'boolean',
  'isLongRunning?': 'boolean',
  'name?': 'string | null',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'trigger?': CommandTriggerSchema,
  'suppressMessages?': 'boolean',
  'clientUserAgent?': 'string | null',
  '+': 'reject',
})

export type CommandSchema = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPrioritySchema = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatusSchema = typeof CommandStatusSchema.infer

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'")

export type CommandResultSchema = typeof CommandResultSchema.infer

export const CommandResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'commandName?': 'string | null',
  'message?': 'string | null',
  'body?': CommandSchema,
  'priority?': CommandPrioritySchema,
  'status?': CommandStatusSchema,
  'result?': CommandResultSchema,
  'queued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ended?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration?': 'string | null',
  'exception?': 'string | null',
  'trigger?': CommandTriggerSchema,
  'clientUserAgent?': 'string | null',
  'stateChangeTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type CommandResourceSchema = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResourceSchema = typeof CustomFilterResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

export type DatabaseTypeSchema = typeof DatabaseTypeSchema.infer

export const DelayProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableUsenet?': 'boolean',
  'enableTorrent?': 'boolean',
  'preferredProtocol?': DownloadProtocolSchema,
  'usenetDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'torrentDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bypassIfHighestQuality?': 'boolean',
  'bypassIfAboveCustomFormatScore?': 'boolean',
  'minimumCustomFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type DelayProfileResourceSchema = typeof DelayProfileResourceSchema.infer

export const DevelopmentConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataSource?': 'string | null',
  'consoleLogLevel?': 'string | null',
  'logSql?': 'boolean',
  'logRotate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filterSentryEvents?': 'boolean',
  '+': 'reject',
})

export type DevelopmentConfigResourceSchema = typeof DevelopmentConfigResourceSchema.infer

export const DiskSpaceResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'label?': 'string | null',
  'freeSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type DiskSpaceResourceSchema = typeof DiskSpaceResourceSchema.infer

export const DownloadClientBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enable?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'removeCompletedDownloads?': 'boolean | null',
  'removeFailedDownloads?': 'boolean | null',
  '+': 'reject',
})

export type DownloadClientBulkResourceSchema = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
})

export type DownloadClientConfigResourceSchema = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageTypeSchema = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

export type ProviderMessageSchema = typeof ProviderMessageSchema.infer

export const DownloadClientResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  DownloadClientResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'DownloadClientResourceSchema[] | null',
    'enable?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'removeCompletedDownloads?': 'boolean',
    'removeFailedDownloads?': 'boolean',
    '+': 'reject',
  },
}).export().DownloadClientResourceSchema

export type DownloadClientResourceSchema = typeof DownloadClientResourceSchema.infer

export const EntityHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'bookFileImported' | 'downloadFailed' | 'bookFileDeleted' | 'bookFileRenamed' | 'bookImportIncomplete' | 'downloadImported' | 'bookFileRetagged' | 'downloadIgnored'",
)

export type EntityHistoryEventTypeSchema = typeof EntityHistoryEventTypeSchema.infer

export const FileDateTypeSchema = type("'none' | 'bookReleaseDate'")

export type FileDateTypeSchema = typeof FileDateTypeSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResultSchema = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResourceSchema = typeof HealthResourceSchema.infer

export const HistoryResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceTitle?': 'string | null',
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'qualityCutoffNotMet?': 'boolean',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'downloadId?': 'string | null',
  'eventType?': EntityHistoryEventTypeSchema,
  'data?': type(type({ '[string]': 'string | null' })).or('null'),
  'book?': BookResourceSchema,
  'author?': AuthorResourceSchema,
  '+': 'reject',
})

export type HistoryResourceSchema = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResourceSchema = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanismSchema = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

export type ProxyTypeSchema = typeof ProxyTypeSchema.infer

export const HostConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bindAddress?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableSsl?': 'boolean',
  'launchBrowser?': 'boolean',
  'authenticationMethod?': AuthenticationTypeSchema,
  'authenticationRequired?': AuthenticationRequiredTypeSchema,
  'analyticsEnabled?': 'boolean',
  'username?': 'string | null',
  'password?': 'string | null',
  'passwordConfirmation?': 'string | null',
  'logLevel?': 'string | null',
  'consoleLogLevel?': 'string | null',
  'branch?': 'string | null',
  'apiKey?': 'string | null',
  'sslCertPath?': 'string | null',
  'sslCertPassword?': 'string | null',
  'urlBase?': 'string | null',
  'instanceName?': 'string | null',
  'applicationUrl?': 'string | null',
  'updateAutomatically?': 'boolean',
  'updateMechanism?': UpdateMechanismSchema,
  'updateScriptPath?': 'string | null',
  'proxyEnabled?': 'boolean',
  'proxyType?': ProxyTypeSchema,
  'proxyHostname?': 'string | null',
  'proxyPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'proxyUsername?': 'string | null',
  'proxyPassword?': 'string | null',
  'proxyBypassFilter?': 'string | null',
  'proxyBypassLocalAddresses?': 'boolean',
  'certificateValidation?': CertificateValidationTypeSchema,
  'backupFolder?': 'string | null',
  'backupInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'backupRetention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trustCgnatIpAddresses?': 'boolean',
  '+': 'reject',
})

export type HostConfigResourceSchema = typeof HostConfigResourceSchema.infer

export const ImportListBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableAutomaticAdd?': 'boolean | null',
  'rootFolderPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ImportListBulkResourceSchema = typeof ImportListBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'authorName?': 'string | null',
  '+': 'reject',
})

export type ImportListExclusionResourceSchema = typeof ImportListExclusionResourceSchema.infer

export const ImportListMonitorTypeSchema = type("'none' | 'specificBook' | 'entireAuthor'")

export type ImportListMonitorTypeSchema = typeof ImportListMonitorTypeSchema.infer

export const ImportListTypeSchema = type("'program' | 'goodreads' | 'other'")

export type ImportListTypeSchema = typeof ImportListTypeSchema.infer

export const ImportListResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  ImportListMonitorTypeSchema: ImportListMonitorTypeSchema,
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  ImportListTypeSchema: ImportListTypeSchema,
  ImportListResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'ImportListResourceSchema[] | null',
    'enableAutomaticAdd?': 'boolean',
    'shouldMonitor?': 'ImportListMonitorTypeSchema',
    'shouldMonitorExisting?': 'boolean',
    'shouldSearch?': 'boolean',
    'rootFolderPath?': 'string | null',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'listType?': 'ImportListTypeSchema',
    'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'minRefreshInterval?': 'string',
    '+': 'reject',
  },
}).export().ImportListResourceSchema

export type ImportListResourceSchema = typeof ImportListResourceSchema.infer

export const IndexerBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableRss?': 'boolean | null',
  'enableAutomaticSearch?': 'boolean | null',
  'enableInteractiveSearch?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type IndexerBulkResourceSchema = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type IndexerConfigResourceSchema = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type IndexerFlagResourceSchema = typeof IndexerFlagResourceSchema.infer

export const IndexerResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  IndexerResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'IndexerResourceSchema[] | null',
    'enableRss?': 'boolean',
    'enableAutomaticSearch?': 'boolean',
    'enableInteractiveSearch?': 'boolean',
    'supportsRss?': 'boolean',
    'supportsSearch?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
}).export().IndexerResourceSchema

export type IndexerResourceSchema = typeof IndexerResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type LanguageResourceSchema = typeof LanguageResourceSchema.infer

export const LogFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string | null',
  'lastWriteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contentsUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  '+': 'reject',
})

export type LogFileResourceSchema = typeof LogFileResourceSchema.infer

export const LogResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exception?': 'string | null',
  'exceptionType?': 'string | null',
  'level?': 'string | null',
  'logger?': 'string | null',
  'message?': 'string | null',
  'method?': 'string | null',
  '+': 'reject',
})

export type LogResourceSchema = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResourceSchema = typeof LogResourcePagingResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'")

export type RejectionTypeSchema = typeof RejectionTypeSchema.infer

export const RejectionSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
})

export type RejectionSchema = typeof RejectionSchema.infer

export const ManualImportResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'name?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'author?': AuthorResourceSchema,
  'book?': BookResourceSchema,
  'foreignEditionId?': 'string | null',
  'quality?': QualityModelSchema,
  'releaseGroup?': 'string | null',
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rejections?': type(type(RejectionSchema).array()).or('null'),
  'audioTags?': ParsedTrackInfoSchema,
  'additionalFile?': 'boolean',
  'replaceExistingFiles?': 'boolean',
  'disableReleaseSwitching?': 'boolean',
  '+': 'reject',
})

export type ManualImportResourceSchema = typeof ManualImportResourceSchema.infer

export const ManualImportUpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'name?': 'string | null',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'foreignEditionId?': 'string | null',
  'quality?': QualityModelSchema,
  'releaseGroup?': 'string | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'additionalFile?': 'boolean',
  'replaceExistingFiles?': 'boolean',
  'disableReleaseSwitching?': 'boolean',
  'rejections?': type(type(RejectionSchema).array()).or('null'),
  '+': 'reject',
})

export type ManualImportUpdateResourceSchema = typeof ManualImportUpdateResourceSchema.infer

export const ProperDownloadTypesSchema = type("'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'")

export type ProperDownloadTypesSchema = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'")

export type RescanAfterRefreshTypeSchema = typeof RescanAfterRefreshTypeSchema.infer

export const MediaManagementConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autoUnmonitorPreviouslyDownloadedBooks?': 'boolean',
  'recycleBin?': 'string | null',
  'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
  'createEmptyAuthorFolders?': 'boolean',
  'deleteEmptyFolders?': 'boolean',
  'fileDate?': FileDateTypeSchema,
  'watchLibraryForChanges?': 'boolean',
  'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
  'allowFingerprinting?': AllowFingerprintingSchema,
  'setPermissionsLinux?': 'boolean',
  'chmodFolder?': 'string | null',
  'chownGroup?': 'string | null',
  'skipFreeSpaceCheckWhenImporting?': 'boolean',
  'minimumFreeSpaceWhenImporting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'copyUsingHardlinks?': 'boolean',
  'importExtraFiles?': 'boolean',
  'extraFileExtensions?': 'string | null',
  '+': 'reject',
})

export type MediaManagementConfigResourceSchema = typeof MediaManagementConfigResourceSchema.infer

export const MetadataProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'minPopularity?': 'number',
  'skipMissingDate?': 'boolean',
  'skipMissingIsbn?': 'boolean',
  'skipPartsAndSets?': 'boolean',
  'skipSeriesSecondary?': 'boolean',
  'allowedLanguages?': 'string | null',
  'minPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ignored?': 'string[] | null',
  '+': 'reject',
})

export type MetadataProfileResourceSchema = typeof MetadataProfileResourceSchema.infer

export const WriteAudioTagsTypeSchema = type("'no' | 'newFiles' | 'allFiles' | 'sync'")

export type WriteAudioTagsTypeSchema = typeof WriteAudioTagsTypeSchema.infer

export const WriteBookTagsTypeSchema = type("'newFiles' | 'allFiles' | 'sync'")

export type WriteBookTagsTypeSchema = typeof WriteBookTagsTypeSchema.infer

export const MetadataProviderConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'writeAudioTags?': WriteAudioTagsTypeSchema,
  'scrubAudioTags?': 'boolean',
  'writeBookTags?': WriteBookTagsTypeSchema,
  'updateCovers?': 'boolean',
  'embedMetadata?': 'boolean',
  '+': 'reject',
})

export type MetadataProviderConfigResourceSchema = typeof MetadataProviderConfigResourceSchema.infer

export const MetadataResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  MetadataResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'MetadataResourceSchema[] | null',
    'enable?': 'boolean',
    '+': 'reject',
  },
}).export().MetadataResourceSchema

export type MetadataResourceSchema = typeof MetadataResourceSchema.infer

export const NamingConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'renameBooks?': 'boolean',
  'replaceIllegalCharacters?': 'boolean',
  'colonReplacementFormat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'standardBookFormat?': 'string | null',
  'authorFolderFormat?': 'string | null',
  'includeAuthorName?': 'boolean',
  'includeBookTitle?': 'boolean',
  'includeQuality?': 'boolean',
  'replaceSpaces?': 'boolean',
  'separator?': 'string | null',
  'numberStyle?': 'string | null',
  '+': 'reject',
})

export type NamingConfigResourceSchema = typeof NamingConfigResourceSchema.infer

export const NotificationResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  NotificationResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'NotificationResourceSchema[] | null',
    'link?': 'string | null',
    'onGrab?': 'boolean',
    'onReleaseImport?': 'boolean',
    'onUpgrade?': 'boolean',
    'onRename?': 'boolean',
    'onAuthorAdded?': 'boolean',
    'onAuthorDelete?': 'boolean',
    'onBookDelete?': 'boolean',
    'onBookFileDelete?': 'boolean',
    'onBookFileDeleteForUpgrade?': 'boolean',
    'onHealthIssue?': 'boolean',
    'onDownloadFailure?': 'boolean',
    'onImportFailure?': 'boolean',
    'onBookRetag?': 'boolean',
    'onApplicationUpdate?': 'boolean',
    'supportsOnGrab?': 'boolean',
    'supportsOnReleaseImport?': 'boolean',
    'supportsOnUpgrade?': 'boolean',
    'supportsOnRename?': 'boolean',
    'supportsOnAuthorAdded?': 'boolean',
    'supportsOnAuthorDelete?': 'boolean',
    'supportsOnBookDelete?': 'boolean',
    'supportsOnBookFileDelete?': 'boolean',
    'supportsOnBookFileDeleteForUpgrade?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'supportsOnDownloadFailure?': 'boolean',
    'supportsOnImportFailure?': 'boolean',
    'supportsOnBookRetag?': 'boolean',
    'supportsOnApplicationUpdate?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().NotificationResourceSchema

export type NotificationResourceSchema = typeof NotificationResourceSchema.infer

export const ParsedBookInfoSchema = type({
  'bookTitle?': 'string | null',
  'authorName?': 'string | null',
  'authorTitleInfo?': AuthorTitleInfoSchema,
  'quality?': QualityModelSchema,
  'releaseDate?': 'string | null',
  'discography?': 'boolean',
  'discographyStart?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discographyEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'releaseVersion?': 'string | null',
  'releaseTitle?': 'string | null',
  '+': 'reject',
})

export type ParsedBookInfoSchema = typeof ParsedBookInfoSchema.infer

export const ParseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'parsedBookInfo?': ParsedBookInfoSchema,
  'author?': AuthorResourceSchema,
  'books?': type(type(BookResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type ParseResourceSchema = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResourceSchema = typeof PingResourceSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileFormatItemResourceSchema = typeof ProfileFormatItemResourceSchema.infer

export const QualityDefinitionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quality?': QualitySchema,
  'title?': 'string | null',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minSize?': 'number | null',
  'maxSize?': 'number | null',
  '+': 'reject',
})

export type QualityDefinitionResourceSchema = typeof QualityDefinitionResourceSchema.infer

export const QualityProfileQualityItemResourceSchema = scope({
  QualitySchema: QualitySchema,
  QualityProfileQualityItemResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'quality?': 'QualitySchema',
    'items?': 'QualityProfileQualityItemResourceSchema[] | null',
    'allowed?': 'boolean',
    '+': 'reject',
  },
}).export().QualityProfileQualityItemResourceSchema

export type QualityProfileQualityItemResourceSchema =
  typeof QualityProfileQualityItemResourceSchema.infer

export const QualityProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'upgradeAllowed?': 'boolean',
  'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
  'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type QualityProfileResourceSchema = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type QueueBulkResourceSchema = typeof QueueBulkResourceSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'")

export type TrackedDownloadStatusSchema = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'downloadFailed' | 'downloadFailedPending' | 'importPending' | 'importing' | 'importFailed' | 'imported' | 'ignored'",
)

export type TrackedDownloadStateSchema = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
})

export type TrackedDownloadStatusMessageSchema = typeof TrackedDownloadStatusMessageSchema.infer

export const QueueResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'author?': AuthorResourceSchema,
  'book?': BookResourceSchema,
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number',
  'title?': 'string | null',
  'sizeleft?': 'number',
  'timeleft?': 'string | null',
  'estimatedCompletionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': 'string | null',
  'trackedDownloadStatus?': TrackedDownloadStatusSchema,
  'trackedDownloadState?': TrackedDownloadStateSchema,
  'statusMessages?': type(type(TrackedDownloadStatusMessageSchema).array()).or('null'),
  'errorMessage?': 'string | null',
  'downloadId?': 'string | null',
  'protocol?': DownloadProtocolSchema,
  'downloadClient?': 'string | null',
  'downloadClientHasPostImportCategory?': 'boolean',
  'indexer?': 'string | null',
  'outputPath?': 'string | null',
  'downloadForced?': 'boolean',
  '+': 'reject',
})

export type QueueResourceSchema = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type QueueResourcePagingResourceSchema = typeof QueueResourcePagingResourceSchema.infer

export const QueueStatusResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unknownCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'errors?': 'boolean',
  'warnings?': 'boolean',
  'unknownErrors?': 'boolean',
  'unknownWarnings?': 'boolean',
  '+': 'reject',
})

export type QueueStatusResourceSchema = typeof QueueStatusResourceSchema.infer

export const ReleaseProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enabled?': 'boolean',
  'required?': 'string[] | null',
  'ignored?': 'string[] | null',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type ReleaseProfileResourceSchema = typeof ReleaseProfileResourceSchema.infer

export const ReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'quality?': QualityModelSchema,
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageHours?': 'number',
  'ageMinutes?': 'number',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexer?': 'string | null',
  'releaseGroup?': 'string | null',
  'subGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'title?': 'string | null',
  'discography?': 'boolean',
  'sceneSource?': 'boolean',
  'airDate?': 'string | null',
  'authorName?': 'string | null',
  'bookTitle?': 'string | null',
  'approved?': 'boolean',
  'temporarilyRejected?': 'boolean',
  'rejected?': 'boolean',
  'rejections?': 'string[] | null',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'commentUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  'infoUrl?': 'string | null',
  'downloadAllowed?': 'boolean',
  'releaseWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'magnetUrl?': 'string | null',
  'infoHash?': 'string | null',
  'seeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leechers?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'protocol?': DownloadProtocolSchema,
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClient?': 'string | null',
  '+': 'reject',
})

export type ReleaseResourceSchema = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
})

export type RemotePathMappingResourceSchema = typeof RemotePathMappingResourceSchema.infer

export const RenameBookResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingPath?': 'string | null',
  'newPath?': 'string | null',
  '+': 'reject',
})

export type RenameBookResourceSchema = typeof RenameBookResourceSchema.infer

export const TagDifferenceSchema = type({
  'field?': 'string | null',
  'oldValue?': 'string | null',
  'newValue?': 'string | null',
  '+': 'reject',
})

export type TagDifferenceSchema = typeof TagDifferenceSchema.infer

export const RetagBookResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'bookFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'changes?': type(type(TagDifferenceSchema).array()).or('null'),
  '+': 'reject',
})

export type RetagBookResourceSchema = typeof RetagBookResourceSchema.infer

export const RootFolderResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'defaultMetadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultQualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultMonitorOption?': MonitorTypesSchema,
  'defaultNewItemMonitorOption?': NewItemMonitorTypesSchema,
  'defaultTags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'isCalibreLibrary?': 'boolean',
  'host?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'urlBase?': 'string | null',
  'username?': 'string | null',
  'password?': 'string | null',
  'library?': 'string | null',
  'outputFormat?': 'string | null',
  'outputProfile?': 'string | null',
  'useSsl?': 'boolean',
  'accessible?': 'boolean',
  'freeSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'totalSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  '+': 'reject',
})

export type RootFolderResourceSchema = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeModeSchema = typeof RuntimeModeSchema.infer

export const SeriesBookLinkResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'position?': 'string | null',
  'seriesPosition?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'seriesId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type SeriesBookLinkResourceSchema = typeof SeriesBookLinkResourceSchema.infer

export const SeriesResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'description?': 'string | null',
  'links?': type(type(SeriesBookLinkResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type SeriesResourceSchema = typeof SeriesResourceSchema.infer

export const SystemResourceSchema = type({
  'appName?': 'string | null',
  'instanceName?': 'string | null',
  'version?': 'string | null',
  'buildTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isDebug?': 'boolean',
  'isProduction?': 'boolean',
  'isAdmin?': 'boolean',
  'isUserInteractive?': 'boolean',
  'startupPath?': 'string | null',
  'appData?': 'string | null',
  'osName?': 'string | null',
  'osVersion?': 'string | null',
  'isNetCore?': 'boolean',
  'isLinux?': 'boolean',
  'isOsx?': 'boolean',
  'isWindows?': 'boolean',
  'isDocker?': 'boolean',
  'mode?': RuntimeModeSchema,
  'branch?': 'string | null',
  'databaseType?': DatabaseTypeSchema,
  'databaseVersion?': 'string | null',
  'authentication?': AuthenticationTypeSchema,
  'migrationVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'urlBase?': 'string | null',
  'runtimeVersion?': 'string | null',
  'runtimeName?': 'string | null',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageVersion?': 'string | null',
  'packageAuthor?': 'string | null',
  'packageUpdateMechanism?': UpdateMechanismSchema,
  'packageUpdateMechanismMessage?': 'string | null',
  '+': 'reject',
})

export type SystemResourceSchema = typeof SystemResourceSchema.infer

export const TagDetailsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'delayProfileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'importListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'notificationIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'restrictionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'indexerIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'downloadClientIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'authorIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type TagDetailsResourceSchema = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

export type TagResourceSchema = typeof TagResourceSchema.infer

export const TaskResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'taskName?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastDuration?': 'string',
  '+': 'reject',
})

export type TaskResourceSchema = typeof TaskResourceSchema.infer

export const UiConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarWeekColumnHeader?': 'string | null',
  'shortDateFormat?': 'string | null',
  'longDateFormat?': 'string | null',
  'timeFormat?': 'string | null',
  'showRelativeDates?': 'boolean',
  'enableColorImpairedMode?': 'boolean',
  'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'theme?': 'string | null',
  '+': 'reject',
})

export type UiConfigResourceSchema = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

export type UpdateChangesSchema = typeof UpdateChangesSchema.infer

export const UpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string | null',
  'branch?': 'string | null',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileName?': 'string | null',
  'url?': 'string | null',
  'installed?': 'boolean',
  'installedOn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'installable?': 'boolean',
  'latest?': 'boolean',
  'changes?': UpdateChangesSchema,
  'hash?': 'string | null',
  '+': 'reject',
})

export type UpdateResourceSchema = typeof UpdateResourceSchema.infer
