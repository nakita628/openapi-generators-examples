import { type } from 'arktype'

export const DataModelSchema = type({
  'key?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DataModelSchema = typeof DataModelSchema.infer

export const ArticleSchema = DataModelSchema

export type ArticleSchema = typeof ArticleSchema.infer

export const AssetSchema = type({
  'key?': 'string',
  'label?': 'string',
  'length?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AssetSchema = typeof AssetSchema.infer

export const DataIndexSchema = DataModelSchema

export type DataIndexSchema = typeof DataIndexSchema.infer

export const CategorySchema = DataIndexSchema

export type CategorySchema = typeof CategorySchema.infer

export const ContactSchema = type({
  'emailAddress?': 'string',
  'fullName?': 'string',
  'mobileNumber?': 'string',
  'phoneNumber?': 'string',
})

export type ContactSchema = typeof ContactSchema.infer

export const DocumentContactSchema = type({ 'details?': 'string', 'title?': 'string' })

export type DocumentContactSchema = typeof DocumentContactSchema.infer

export const DocumentSchema = type({
  'byline?': 'string',
  'contacts?': type(DocumentContactSchema).array(),
  'detailsHtml?': 'string',
  'headline?': 'string',
  'languageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageTitle?': 'string',
  'subheadline?': 'string',
})

export type DocumentSchema = typeof DocumentSchema.infer

export const EditionSchema = DataModelSchema

export type EditionSchema = typeof EditionSchema.infer

export const EditionImageSchema = DataModelSchema

export type EditionImageSchema = typeof EditionImageSchema.infer

export const FacebookPostSchema = DataModelSchema

export type FacebookPostSchema = typeof FacebookPostSchema.infer

export const HomeSchema = DataIndexSchema

export type HomeSchema = typeof HomeSchema.infer

export const KeyValuePair2Schema = type({ 'key?': 'string', 'value?': 'string' })

export type KeyValuePair2Schema = typeof KeyValuePair2Schema.infer

export const MinisterSchema = DataModelSchema

export type MinisterSchema = typeof MinisterSchema.infer

export const ResourceLinkSchema = DataModelSchema

export type ResourceLinkSchema = typeof ResourceLinkSchema.infer

export const MinistrySchema = CategorySchema

export type MinistrySchema = typeof MinistrySchema.infer

export const NewsletterSchema = DataModelSchema

export type NewsletterSchema = typeof NewsletterSchema.infer

export const PostSchema = DataModelSchema

export type PostSchema = typeof PostSchema.infer

export const SectorSchema = CategorySchema

export type SectorSchema = typeof SectorSchema.infer

export const ServiceSchema = CategorySchema

export type ServiceSchema = typeof ServiceSchema.infer

export const SlideSchema = DataModelSchema

export type SlideSchema = typeof SlideSchema.infer

export const TagSchema = CategorySchema

export type TagSchema = typeof TagSchema.infer

export const ThemeSchema = CategorySchema

export type ThemeSchema = typeof ThemeSchema.infer
