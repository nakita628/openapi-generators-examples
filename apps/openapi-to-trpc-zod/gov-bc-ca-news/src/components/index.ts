import * as z from 'zod'

export const DataModelSchema = z.object({
  key: z.string().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DataModelSchema = z.infer<typeof DataModelSchema>

export const ArticleSchema = DataModelSchema

export type ArticleSchema = z.infer<typeof ArticleSchema>

export const AssetSchema = z.object({
  key: z.string().exactOptional(),
  label: z.string().exactOptional(),
  length: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AssetSchema = z.infer<typeof AssetSchema>

export const DataIndexSchema = DataModelSchema

export type DataIndexSchema = z.infer<typeof DataIndexSchema>

export const CategorySchema = DataIndexSchema

export type CategorySchema = z.infer<typeof CategorySchema>

export const ContactSchema = z.object({
  emailAddress: z.string().exactOptional(),
  fullName: z.string().exactOptional(),
  mobileNumber: z.string().exactOptional(),
  phoneNumber: z.string().exactOptional(),
})

export type ContactSchema = z.infer<typeof ContactSchema>

export const DocumentContactSchema = z.object({
  details: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type DocumentContactSchema = z.infer<typeof DocumentContactSchema>

export const DocumentSchema = z.object({
  byline: z.string().exactOptional(),
  contacts: z.array(DocumentContactSchema).exactOptional(),
  detailsHtml: z.string().exactOptional(),
  headline: z.string().exactOptional(),
  languageId: z.int32().exactOptional(),
  pageTitle: z.string().exactOptional(),
  subheadline: z.string().exactOptional(),
})

export type DocumentSchema = z.infer<typeof DocumentSchema>

export const EditionSchema = DataModelSchema

export type EditionSchema = z.infer<typeof EditionSchema>

export const EditionImageSchema = DataModelSchema

export type EditionImageSchema = z.infer<typeof EditionImageSchema>

export const FacebookPostSchema = DataModelSchema

export type FacebookPostSchema = z.infer<typeof FacebookPostSchema>

export const HomeSchema = DataIndexSchema

export type HomeSchema = z.infer<typeof HomeSchema>

export const KeyValuePair2Schema = z.object({
  key: z.string().meta({ readOnly: true }).exactOptional(),
  value: z.string().meta({ readOnly: true }).exactOptional(),
})

export type KeyValuePair2Schema = z.infer<typeof KeyValuePair2Schema>

export const MinisterSchema = DataModelSchema

export type MinisterSchema = z.infer<typeof MinisterSchema>

export const ResourceLinkSchema = DataModelSchema

export type ResourceLinkSchema = z.infer<typeof ResourceLinkSchema>

export const MinistrySchema = CategorySchema

export type MinistrySchema = z.infer<typeof MinistrySchema>

export const NewsletterSchema = DataModelSchema

export type NewsletterSchema = z.infer<typeof NewsletterSchema>

export const PostSchema = DataModelSchema

export type PostSchema = z.infer<typeof PostSchema>

export const SectorSchema = CategorySchema

export type SectorSchema = z.infer<typeof SectorSchema>

export const ServiceSchema = CategorySchema

export type ServiceSchema = z.infer<typeof ServiceSchema>

export const SlideSchema = DataModelSchema

export type SlideSchema = z.infer<typeof SlideSchema>

export const TagSchema = CategorySchema

export type TagSchema = z.infer<typeof TagSchema>

export const ThemeSchema = CategorySchema

export type ThemeSchema = z.infer<typeof ThemeSchema>
