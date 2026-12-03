import * as v from 'valibot'

export const DataModelSchema = v.partial(
  v.object({
    key: v.string(),
    timestamp: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DataModelSchema = v.InferOutput<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type ArticleSchema = v.InferOutput<typeof ArticleSchema>

export const AssetSchema = v.partial(
  v.object({
    key: v.string(),
    label: v.string(),
    length: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type AssetSchema = v.InferOutput<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndexSchema = v.InferOutput<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type CategorySchema = v.InferOutput<typeof CategorySchema>

export const ContactSchema = v.partial(
  v.object({
    emailAddress: v.string(),
    fullName: v.string(),
    mobileNumber: v.string(),
    phoneNumber: v.string(),
  }),
)

export type ContactSchema = v.InferOutput<typeof ContactSchema>

export const DocumentContactSchema = v.partial(v.object({ details: v.string(), title: v.string() }))

export type DocumentContactSchema = v.InferOutput<typeof DocumentContactSchema>

export const DocumentSchema = v.partial(
  v.object({
    byline: v.string(),
    contacts: v.array(DocumentContactSchema),
    detailsHtml: v.string(),
    headline: v.string(),
    languageId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageTitle: v.string(),
    subheadline: v.string(),
  }),
)

export type DocumentSchema = v.InferOutput<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type EditionSchema = v.InferOutput<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImageSchema = v.InferOutput<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPostSchema = v.InferOutput<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type HomeSchema = v.InferOutput<typeof HomeSchema>

export const KeyValuePair2Schema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.metadata({ readOnly: true })),
    value: v.pipe(v.string(), v.metadata({ readOnly: true })),
  }),
)

export type KeyValuePair2Schema = v.InferOutput<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type MinisterSchema = v.InferOutput<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLinkSchema = v.InferOutput<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type MinistrySchema = v.InferOutput<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type NewsletterSchema = v.InferOutput<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type PostSchema = v.InferOutput<typeof PostSchema>

export const SectorSchema = CategorySchema

export type SectorSchema = v.InferOutput<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type ServiceSchema = v.InferOutput<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type SlideSchema = v.InferOutput<typeof SlideSchema>

export const TagSchema = CategorySchema

export type TagSchema = v.InferOutput<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type ThemeSchema = v.InferOutput<typeof ThemeSchema>
