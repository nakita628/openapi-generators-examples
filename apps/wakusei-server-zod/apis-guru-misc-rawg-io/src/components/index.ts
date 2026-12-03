import * as z from 'zod'

export const DeveloperSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type DeveloperSchema = z.infer<typeof DeveloperSchema>

export const DeveloperSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type DeveloperSingleSchema = z.infer<typeof DeveloperSingleSchema>

export const GameSchema = z.object({
  added: z.int().meta({ readOnly: true }).exactOptional(),
  added_by_status: z.object({}).meta({ readOnly: true }).exactOptional(),
  background_image: z.url().meta({ readOnly: true }).exactOptional(),
  esrb_rating: z
    .object({
      id: z.int().exactOptional(),
      name: z
        .enum(['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'])
        .exactOptional(),
      slug: z
        .enum(['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'])
        .exactOptional(),
    })
    .nullable()
    .exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  platforms: z
    .array(
      z.object({
        platform: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            slug: z.string().exactOptional(),
          })
          .exactOptional(),
        released_at: z.string().nullable().exactOptional(),
        requirements: z
          .object({ minimum: z.string().exactOptional(), recommended: z.string().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .exactOptional(),
  playtime: z.int().meta({ description: 'in hours', readOnly: true }).exactOptional(),
  rating: z.number(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  ratings: z.object({}).meta({ readOnly: true }).exactOptional(),
  ratings_count: z.int().meta({ readOnly: true }).exactOptional(),
  released: z.iso.date().meta({ readOnly: true }).exactOptional(),
  reviews_text_count: z.string().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  suggestions_count: z.int().meta({ readOnly: true }).exactOptional(),
  tba: z.boolean().meta({ readOnly: true }).exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type GameSchema = z.infer<typeof GameSchema>

export const GamePersonListSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GamePersonListSchema = z.infer<typeof GamePersonListSchema>

export const GamePlatformMetacriticSchema = z.object({
  metascore: z.int().meta({ readOnly: true }).exactOptional(),
  url: z.string().min(1).meta({ readOnly: true }).exactOptional(),
})

export type GamePlatformMetacriticSchema = z.infer<typeof GamePlatformMetacriticSchema>

export const GameSingleSchema = z.object({
  achievements_count: z.int().meta({ readOnly: true }).exactOptional(),
  added: z.int().meta({ readOnly: true }).exactOptional(),
  added_by_status: z.object({}).meta({ readOnly: true }).exactOptional(),
  additions_count: z.int().meta({ readOnly: true }).exactOptional(),
  alternative_names: z.array(z.string().min(1).max(200)).meta({ readOnly: true }).exactOptional(),
  background_image: z.url().meta({ readOnly: true }).exactOptional(),
  background_image_additional: z.string().meta({ readOnly: true }).exactOptional(),
  creators_count: z.int().meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  esrb_rating: z
    .object({
      id: z.int().exactOptional(),
      name: z
        .enum(['Everyone', 'Everyone 10+', 'Teen', 'Mature', 'Adults Only', 'Rating Pending'])
        .exactOptional(),
      slug: z
        .enum(['everyone', 'everyone-10-plus', 'teen', 'mature', 'adults-only', 'rating-pending'])
        .exactOptional(),
    })
    .nullable()
    .exactOptional(),
  game_series_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic: z.int().meta({ readOnly: true }).exactOptional(),
  metacritic_platforms: z
    .array(GamePlatformMetacriticSchema)
    .meta({ readOnly: true })
    .exactOptional(),
  metacritic_url: z
    .string()
    .min(1)
    .meta({
      description:
        'For example "http://www.metacritic.com/game/playstation-4/the-witcher-3-wild-hunt"',
      readOnly: true,
    })
    .exactOptional(),
  movies_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name_original: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  parent_achievements_count: z.string().meta({ readOnly: true }).exactOptional(),
  parents_count: z.int().meta({ readOnly: true }).exactOptional(),
  platforms: z
    .array(
      z.object({
        platform: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            slug: z.string().exactOptional(),
          })
          .exactOptional(),
        released_at: z.string().nullable().exactOptional(),
        requirements: z
          .object({ minimum: z.string().exactOptional(), recommended: z.string().exactOptional() })
          .nullable()
          .exactOptional(),
      }),
    )
    .exactOptional(),
  playtime: z.int().meta({ description: 'in hours', readOnly: true }).exactOptional(),
  rating: z.number(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  ratings: z.object({}).meta({ readOnly: true }).exactOptional(),
  ratings_count: z.int().meta({ readOnly: true }).exactOptional(),
  reactions: z.object({}).meta({ readOnly: true }).exactOptional(),
  reddit_count: z.int().meta({ readOnly: true }).exactOptional(),
  reddit_description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_logo: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  reddit_url: z
    .string()
    .min(1)
    .meta({
      description: 'For example "https://www.reddit.com/r/uncharted/" or "uncharted"',
      readOnly: true,
    })
    .exactOptional(),
  released: z.iso.date().meta({ readOnly: true }).exactOptional(),
  reviews_text_count: z.string().meta({ readOnly: true }).exactOptional(),
  screenshots_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  suggestions_count: z.int().meta({ readOnly: true }).exactOptional(),
  tba: z.boolean().meta({ readOnly: true }).exactOptional(),
  twitch_count: z.string().meta({ readOnly: true }).exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  website: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  youtube_count: z.string().meta({ readOnly: true }).exactOptional(),
})

export type GameSingleSchema = z.infer<typeof GameSingleSchema>

export const GameStoreFullSchema = z.object({
  game_id: z.string().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  store_id: z.string().meta({ readOnly: true }).exactOptional(),
  url: z.url().min(1).max(500),
})

export type GameStoreFullSchema = z.infer<typeof GameStoreFullSchema>

export const GenreSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GenreSchema = z.infer<typeof GenreSchema>

export const GenreSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type GenreSingleSchema = z.infer<typeof GenreSingleSchema>

export const MovieSchema = z.object({
  data: z.object({}).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  preview: z.url().meta({ readOnly: true }).exactOptional(),
})

export type MovieSchema = z.infer<typeof MovieSchema>

export const ParentAchievementSchema = z.object({
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  percent: z.string().meta({ readOnly: true }).exactOptional(),
})

export type ParentAchievementSchema = z.infer<typeof ParentAchievementSchema>

export const PersonSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PersonSchema = z.infer<typeof PersonSchema>

export const PersonSingleSchema = z.object({
  description: z.string().min(1).exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1),
  rating: z.string().meta({ readOnly: true }).exactOptional(),
  rating_top: z.int().meta({ readOnly: true }).exactOptional(),
  reviews_count: z.int().meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type PersonSingleSchema = z.infer<typeof PersonSingleSchema>

export const PlatformSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().nullable().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  year_end: z.int().min(0).max(32767).nullable().exactOptional(),
  year_start: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type PlatformSchema = z.infer<typeof PlatformSchema>

export const PlatformParentSingleSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  platforms: z.array(PlatformSchema),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PlatformParentSingleSchema = z.infer<typeof PlatformParentSingleSchema>

export const PlatformSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().nullable().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
  year_end: z.int().min(0).max(32767).nullable().exactOptional(),
  year_start: z.int().min(0).max(32767).nullable().exactOptional(),
})

export type PlatformSingleSchema = z.infer<typeof PlatformSingleSchema>

export const PositionSchema = z.object({
  id: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PositionSchema = z.infer<typeof PositionSchema>

export const PublisherSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PublisherSchema = z.infer<typeof PublisherSchema>

export const PublisherSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type PublisherSingleSchema = z.infer<typeof PublisherSingleSchema>

export const RedditSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  text: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  url: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  username: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  username_url: z.url().min(1).meta({ readOnly: true }).exactOptional(),
})

export type RedditSchema = z.infer<typeof RedditSchema>

export const ScreenShotSchema = z
  .object({
    height: z.int().meta({ readOnly: true }).exactOptional(),
    hidden: z
      .boolean()
      .default(false)
      .meta({ description: 'Set image as hidden or visible.' })
      .exactOptional(),
    id: z.int().meta({ readOnly: true }).exactOptional(),
    image: z
      .url()
      .meta({ description: 'An image file with size up to 20 MB.', readOnly: true })
      .exactOptional(),
    width: z.int().meta({ readOnly: true }).exactOptional(),
  })
  .meta({ examples: [{ hidden: false, image: '@image.jpg' }] })

export type ScreenShotSchema = z.infer<typeof ScreenShotSchema>

export const StoreSchema = z.object({
  domain: z.string().max(255).nullable().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type StoreSchema = z.infer<typeof StoreSchema>

export const StoreSingleSchema = z.object({
  description: z.string().exactOptional(),
  domain: z.string().max(255).nullable().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type StoreSingleSchema = z.infer<typeof StoreSingleSchema>

export const TagSchema = z.object({
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  language: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const TagSingleSchema = z.object({
  description: z.string().exactOptional(),
  games_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  image_background: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).max(100),
  slug: z
    .string()
    .regex(/^[-a-zA-Z0-9_]+$/)
    .min(1)
    .meta({ readOnly: true })
    .exactOptional(),
})

export type TagSingleSchema = z.infer<typeof TagSingleSchema>

export const TwitchSchema = z.object({
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  external_id: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  language: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  published: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  thumbnail: z.url().min(1).meta({ readOnly: true }).exactOptional(),
  view_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type TwitchSchema = z.infer<typeof TwitchSchema>

export const YoutubeSchema = z.object({
  channel_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  channel_title: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  comments_count: z.int().meta({ readOnly: true }).exactOptional(),
  created: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  dislike_count: z.int().meta({ readOnly: true }).exactOptional(),
  external_id: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  favorite_count: z.int().meta({ readOnly: true }).exactOptional(),
  id: z.int().meta({ readOnly: true }).exactOptional(),
  like_count: z.int().meta({ readOnly: true }).exactOptional(),
  name: z.string().min(1).meta({ readOnly: true }).exactOptional(),
  thumbnails: z.object({}).meta({ readOnly: true }).exactOptional(),
  view_count: z.int().meta({ readOnly: true }).exactOptional(),
})

export type YoutubeSchema = z.infer<typeof YoutubeSchema>
