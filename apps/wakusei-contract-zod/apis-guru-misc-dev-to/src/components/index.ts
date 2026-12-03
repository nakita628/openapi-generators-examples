import * as z from 'zod'

export const ArticleSchema = z
  .object({
    article: z
      .object({
        body_markdown: z.string().exactOptional(),
        canonical_url: z.string().nullable().exactOptional(),
        description: z.string().exactOptional(),
        main_image: z.string().nullable().exactOptional(),
        organization_id: z.int().nullable().exactOptional(),
        published: z.boolean().default(false).exactOptional(),
        series: z.string().nullable().exactOptional(),
        tags: z.string().exactOptional(),
        title: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of an Article to be created/updated' })

export type ArticleSchema = z.infer<typeof ArticleSchema>

export const ArticleFlareTagSchema = z
  .object({
    bg_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Background color (hexadecimal)' })
      .exactOptional(),
    name: z.string().exactOptional(),
    text_color_hex: z
      .string()
      .nullable()
      .meta({ description: 'Text color (hexadecimal)' })
      .exactOptional(),
  })
  .meta({ description: 'Flare tag of the article' })

export type ArticleFlareTagSchema = z.infer<typeof ArticleFlareTagSchema>

export const SharedOrganizationSchema = z
  .object({
    name: z.string().exactOptional(),
    profile_image: z.url().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.url().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    slug: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: 'The organization the resource belongs to' })

export type SharedOrganizationSchema = z.infer<typeof SharedOrganizationSchema>

export const SharedUserSchema = z
  .object({
    github_username: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    twitter_username: z.string().nullable().exactOptional(),
    username: z.string().exactOptional(),
    website_url: z.url().nullable().exactOptional(),
  })
  .meta({ description: 'The resource creator' })

export type SharedUserSchema = z.infer<typeof SharedUserSchema>

export const ArticleIndexSchema = z
  .looseObject({
    canonical_url: z.url(),
    cover_image: z.url().nullable(),
    created_at: z.iso.datetime({ offset: true }),
    crossposted_at: z.iso.datetime({ offset: true }).nullable(),
    description: z.string(),
    edited_at: z.iso.datetime({ offset: true }).nullable(),
    flare_tag: ArticleFlareTagSchema.exactOptional(),
    id: z.int32(),
    last_comment_at: z.iso.datetime({ offset: true }),
    organization: SharedOrganizationSchema.exactOptional(),
    path: z.string(),
    positive_reactions_count: z.int32(),
    public_reactions_count: z.int32(),
    published_at: z.iso.datetime({ offset: true }),
    published_timestamp: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Crossposting or published date time' }),
    readable_publish_date: z.string(),
    reading_time_minutes: z.int32().meta({ description: 'Reading time, in minutes' }),
    slug: z.string(),
    social_image: z.url(),
    tag_list: z.array(z.string()),
    tags: z.string(),
    title: z.string(),
    type_of: z.string(),
    url: z.url(),
    user: SharedUserSchema,
  })
  .refine((val) => ['comments_count'].every((key) => key in val))
  .meta({ description: 'Representation of an article or post returned in a list' })

export type ArticleIndexSchema = z.infer<typeof ArticleIndexSchema>

export const CommentSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    id_code: z.string().exactOptional(),
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
    type_of: z.string().exactOptional(),
  })
  .meta({ description: 'A Comment on an Article or Podcast Episode' })

export type CommentSchema = z.infer<typeof CommentSchema>

export const FollowedTagSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' }),
    name: z.string(),
    points: z.float32(),
  })
  .meta({ description: 'Representation of a followed tag' })

export type FollowedTagSchema = z.infer<typeof FollowedTagSchema>

export const OrganizationSchema = z
  .object({
    github_username: z.string().exactOptional(),
    joined_at: z.string().exactOptional(),
    location: z.string().exactOptional(),
    name: z.string().exactOptional(),
    story: z.string().nullable().exactOptional(),
    summary: z.string().exactOptional(),
    tag_line: z.string().nullable().exactOptional(),
    tech_stack: z.string().exactOptional(),
    twitter_username: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    url: z.string().exactOptional(),
    username: z.string().exactOptional(),
  })
  .meta({ description: 'Representation of an Organization' })

export type OrganizationSchema = z.infer<typeof OrganizationSchema>

export const PageSchema = z
  .object({
    body_json: z
      .string()
      .nullable()
      .meta({ description: 'For JSON pages, the JSON body' })
      .exactOptional(),
    body_markdown: z
      .string()
      .nullable()
      .meta({ description: 'The text (in markdown) of the ad (required)' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'For internal use, helps similar pages from one another' }),
    is_top_level_path: z
      .boolean()
      .meta({
        description:
          "If true, the page is available at '/{slug}' instead of '/page/{slug}', use with caution",
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({ description: 'Used to link to this page in URLs, must be unique and URL-safe' }),
    social_image: z.object({}).nullable().exactOptional(),
    template: z
      .enum(['contained', 'full_within_layout', 'nav_bar_included', 'json'])
      .default('contained')
      .meta({ description: 'Controls what kind of layout the page is rendered in' }),
    title: z.string().meta({ description: 'Title of the page' }),
  })
  .meta({ description: 'Representation of a page object' })

export type PageSchema = z.infer<typeof PageSchema>

export const SharedPodcastSchema = z
  .object({
    image_url: z.url().meta({ description: 'Podcast image url' }).exactOptional(),
    slug: z.string().exactOptional(),
    title: z.string().exactOptional(),
  })
  .meta({ description: 'The podcast that the resource belongs to' })

export type SharedPodcastSchema = z.infer<typeof SharedPodcastSchema>

export const PodcastEpisodeIndexSchema = z
  .object({
    class_name: z.string(),
    id: z.int32(),
    image_url: z.url().meta({ description: 'Podcast episode image url or podcast image url' }),
    path: z.string(),
    podcast: SharedPodcastSchema,
    title: z.string(),
    type_of: z.string(),
  })
  .meta({ description: 'Representation of a podcast episode returned in a list' })

export type PodcastEpisodeIndexSchema = z.infer<typeof PodcastEpisodeIndexSchema>

export const ProfileImageSchema = z
  .object({
    image_of: z
      .string()
      .meta({
        description: 'Determines the type of the profile image owner (user or organization)',
      })
      .exactOptional(),
    profile_image: z.string().meta({ description: 'Profile image (640x640)' }).exactOptional(),
    profile_image_90: z.string().meta({ description: 'Profile image (90x90)' }).exactOptional(),
    type_of: z.string().meta({ description: 'Return profile_image' }).exactOptional(),
  })
  .meta({ description: 'A profile image object' })

export type ProfileImageSchema = z.infer<typeof ProfileImageSchema>

export const TagSchema = z
  .object({
    bg_color_hex: z.string().nullable().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Tag id' })
      .exactOptional(),
    name: z.string().exactOptional(),
    text_color_hex: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'Representation of a tag' })

export type TagSchema = z.infer<typeof TagSchema>

export const UserSchema = z
  .object({
    github_username: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    joined_at: z.string().exactOptional(),
    location: z.string().nullable().exactOptional(),
    name: z.string().exactOptional(),
    profile_image: z.string().exactOptional(),
    summary: z.string().nullable().exactOptional(),
    twitter_username: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    username: z.string().exactOptional(),
    website_url: z.string().nullable().exactOptional(),
  })
  .meta({ description: 'The representation of a user' })

export type UserSchema = z.infer<typeof UserSchema>

export const UserInviteParamSchema = z
  .object({ email: z.string().exactOptional(), name: z.string().nullable().exactOptional() })
  .meta({ description: 'User invite parameters' })

export type UserInviteParamSchema = z.infer<typeof UserInviteParamSchema>

export const VideoArticleSchema = z
  .object({
    cloudinary_video_url: z.string().exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    path: z.string().exactOptional(),
    title: z.string().exactOptional(),
    type_of: z.string().exactOptional(),
    user: z
      .object({ name: z.string().exactOptional() })
      .meta({ description: 'Author of the article' })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    video_duration_in_minutes: z.string().exactOptional(),
    video_source_url: z.string().exactOptional(),
  })
  .meta({ description: 'Representation of an Article with video' })

export type VideoArticleSchema = z.infer<typeof VideoArticleSchema>
