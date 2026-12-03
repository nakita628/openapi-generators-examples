import * as z from 'zod'

export const MetaUserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'profile creation datetime' })
      .exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
    last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'last modified datetime' })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page' })
      .exactOptional(),
    uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
  })
  .nullable()
  .meta({ description: 'SoundCloud User object.' })

export type MetaUserSchema = z.infer<typeof MetaUserSchema>

export const TrackSchema = z
  .object({
    access: z
      .enum(['playable', 'preview', 'blocked'])
      .nullable()
      .meta({
        description:
          'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
      })
      .exactOptional(),
    artwork_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    available_country_codes: z
      .string()
      .meta({ description: 'List of countries where track is available.' })
      .exactOptional(),
    bpm: z.int().meta({ description: 'Tempo.' }).exactOptional(),
    comment_count: z.int().meta({ description: 'Number of comments.' }).exactOptional(),
    commentable: z.boolean().meta({ description: 'Is commentable.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Track description.' }).exactOptional(),
    download_count: z.int().meta({ description: 'NUmber of downloads.' }).exactOptional(),
    download_url: z.string().meta({ description: 'URL to download a track.' }).exactOptional(),
    downloadable: z.string().meta({ description: 'Is downloadable.' }).exactOptional(),
    duration: z.int().meta({ description: 'Track duration.' }).exactOptional(),
    embeddable_by: z
      .string()
      .meta({ description: 'Embeddable by.', deprecated: true })
      .exactOptional(),
    favoritings_count: z.int().meta({ description: 'Number of favoritings.' }).exactOptional(),
    genre: z.string().meta({ description: 'Genre' }).exactOptional(),
    id: z.int().meta({ description: 'Track identifier.' }).exactOptional(),
    isrc: z.string().meta({ description: 'ISRC code.' }).exactOptional(),
    key_signature: z.string().meta({ description: 'Key signature.' }).exactOptional(),
    kind: z.string().meta({ description: 'Type of object (track).' }).exactOptional(),
    label_name: z.string().meta({ description: 'Label user name.' }).exactOptional(),
    license: z.string().meta({ description: 'License' }).exactOptional(),
    permalink_url: z.string().meta({ description: 'Permalink URL.' }).exactOptional(),
    playback_count: z.int().meta({ description: 'Number of plays.' }).exactOptional(),
    purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
    purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
    release: z.string().meta({ description: 'Release.' }).exactOptional(),
    release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
    release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
    release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
    reposts_count: z.int().meta({ description: 'Number of reposts.' }).exactOptional(),
    secret_uri: z.string().meta({ description: 'Secret URL.' }).exactOptional(),
    sharing: z.string().meta({ description: 'Type of sharing (public/private).' }).exactOptional(),
    stream_url: z.string().meta({ description: 'URL to stream.' }).exactOptional(),
    streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
    tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
    title: z.string().meta({ description: 'Track title.' }).exactOptional(),
    uri: z.string().meta({ description: 'Track URI.' }).exactOptional(),
    user: MetaUserSchema.meta({ description: 'User who uploaded a track' }).exactOptional(),
    user_favorite: z.boolean().meta({ description: "Is user's favourite." }).exactOptional(),
    user_playback_count: z
      .int()
      .meta({ description: 'Number of plays by a user.' })
      .exactOptional(),
    waveform_url: z.string().meta({ description: 'Waveform URL.' }).exactOptional(),
  })
  .meta({ description: 'Soundcloud Track object.' })

export type TrackSchema = z.infer<typeof TrackSchema>

export const PlaylistSchema = z
  .object({
    artwork_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    description: z.string().meta({ description: 'Playlist description.' }).exactOptional(),
    downloadable: z.boolean().meta({ description: 'is downloadable.' }).exactOptional(),
    duration: z.int().meta({ description: 'Playlist duration.' }).exactOptional(),
    ean: z.string().meta({ description: 'European Article Number.' }).exactOptional(),
    embeddable_by: z.string().meta({ description: 'Embeddable by.' }).exactOptional(),
    genre: z.string().meta({ description: 'Playlist genre.' }).exactOptional(),
    id: z.int().meta({ description: 'Playlist identifier.' }).exactOptional(),
    kind: z.string().meta({ description: 'Type of Soundcloud object (playlist).' }).exactOptional(),
    label: MetaUserSchema.exactOptional(),
    label_id: z.int().meta({ description: 'Label user identifier.' }).exactOptional(),
    label_name: z.string().meta({ description: 'Label name.' }).exactOptional(),
    last_modified: z.string().meta({ description: 'Last modified timestamp.' }).exactOptional(),
    license: z.string().meta({ description: 'License.' }).exactOptional(),
    likes_count: z.int().meta({ description: 'Count of playlist likes.' }).exactOptional(),
    permalink: z.string().meta({ description: 'Playlist permalink.' }).exactOptional(),
    permalink_url: z.string().meta({ description: 'Playlist permalink URL.' }).exactOptional(),
    playlist_type: z.string().meta({ description: 'Type of playlist.' }).exactOptional(),
    purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
    purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
    release: z.string().meta({ description: 'Release.' }).exactOptional(),
    release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
    release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
    release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
    sharing: z.string().meta({ description: 'Type of sharing (private/public).' }).exactOptional(),
    streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
    tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
    tags: z.string().nullable().meta({ description: 'Tags.' }).exactOptional(),
    title: z.string().meta({ description: 'Playlist title.' }).exactOptional(),
    track_count: z.int().meta({ description: 'Count of tracks.' }).exactOptional(),
    tracks: z.array(TrackSchema).meta({ description: 'List of tracks.' }).exactOptional(),
    tracks_uri: z.string().nullable().meta({ description: 'tracks URI.' }).exactOptional(),
    type: z.string().meta({ description: 'Playlist type.' }).exactOptional(),
    uri: z.string().meta({ description: 'Playlist URI.' }).exactOptional(),
    user: MetaUserSchema.exactOptional(),
    user_id: z.int().meta({ description: 'User identifier.' }).exactOptional(),
  })
  .meta({ description: 'Soundcloud Playlist Object' })

export type PlaylistSchema = z.infer<typeof PlaylistSchema>

export const ActivitiesSchema = z
  .object({
    collection: z
      .array(
        z.object({
          created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
          origin: z
            .union([TrackSchema, PlaylistSchema])
            .meta({ description: 'Origin.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Type of activity (track).' }).exactOptional(),
        }),
      )
      .exactOptional(),
    future_href: z.string().exactOptional(),
    next_href: z.string().exactOptional(),
  })
  .meta({ description: "User's activities." })

export type ActivitiesSchema = z.infer<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = z.object({
  authorization_code: z.string().meta({ description: 'Authorization code' }).exactOptional(),
  client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
  client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
  grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
  redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
})

export type AuthorizationCodeSchema = z.infer<typeof AuthorizationCodeSchema>

export const CommentSchema = z
  .object({
    body: z.string().meta({ description: 'Comment body.' }).exactOptional(),
    created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
    id: z.int().meta({ description: 'Identifier.' }).exactOptional(),
    kind: z.string().meta({ description: 'Kind (comment).' }).exactOptional(),
    timestamp: z.string().meta({ description: 'Timestamp.' }).exactOptional(),
    track_id: z.int().meta({ description: "Track's identifier." }).exactOptional(),
    uri: z.string().meta({ description: "Comment's URL." }).exactOptional(),
    user: z
      .object({
        avatar_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
        followers_count: z.int().meta({ description: 'number of followers.' }).exactOptional(),
        followings_count: z
          .int()
          .meta({ description: 'number of followed users.' })
          .exactOptional(),
        id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
        kind: z.string().meta({ description: 'kind of resource.' }).exactOptional(),
        last_modified: z.string().meta({ description: 'last modified timestamp.' }).exactOptional(),
        permalink: z.string().meta({ description: 'permalink of the resource.' }).exactOptional(),
        permalink_url: z
          .string()
          .meta({ description: 'URL to the SoundCloud.com page.' })
          .exactOptional(),
        reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
        uri: z.string().meta({ description: 'API resource URL.' }).exactOptional(),
        username: z.string().meta({ description: 'username' }).exactOptional(),
      })
      .meta({ description: 'SoundCloud User object' })
      .exactOptional(),
    user_id: z.int().meta({ description: "User's identifier." }).exactOptional(),
  })
  .meta({ description: "User's Comment" })

export type CommentSchema = z.infer<typeof CommentSchema>

export const CommentsSchema = z.object({
  collection: z.array(CommentSchema).exactOptional(),
  next_href: z.string().nullable().exactOptional(),
})

export type CommentsSchema = z.infer<typeof CommentsSchema>

export const CommentsListSchema = z.array(CommentSchema).meta({ deprecated: true })

export type CommentsListSchema = z.infer<typeof CommentsListSchema>

export const CompleteUserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image.' }).exactOptional(),
    city: z.string().meta({ description: 'city.' }).exactOptional(),
    country: z.string().meta({ description: 'country.' }).exactOptional(),
    description: z.string().meta({ description: 'description.' }).exactOptional(),
    discogs_name: z.string().meta({ description: 'discogs name.' }).exactOptional(),
    first_name: z.string().meta({ description: 'first name.' }).exactOptional(),
    followers_count: z.int().meta({ description: 'number of followers.' }).exactOptional(),
    followings_count: z.int().meta({ description: 'number of followed users.' }).exactOptional(),
    full_name: z.string().meta({ description: 'first and last name.' }).exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource.' }).exactOptional(),
    last_modified: z.string().meta({ description: 'last modified timestamp.' }).exactOptional(),
    last_name: z.string().meta({ description: 'last name.' }).exactOptional(),
    locale: z.string().meta({ description: 'locale.' }).exactOptional(),
    myspace_name: z
      .string()
      .meta({ description: 'myspace name', deprecated: true })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource.' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page.' })
      .exactOptional(),
    plan: z.string().meta({ description: 'subscription plan of the user.' }).exactOptional(),
    playlist_count: z.int().meta({ description: 'number of public playlists.' }).exactOptional(),
    primary_email_confirmed: z
      .boolean()
      .meta({ description: 'boolean if email is confirmed.' })
      .exactOptional(),
    private_playlists_count: z
      .int()
      .meta({ description: 'number of private playlists.' })
      .exactOptional(),
    private_tracks_count: z
      .int()
      .meta({ description: 'number of private tracks.' })
      .exactOptional(),
    public_favorites_count: z
      .int()
      .meta({ description: 'number of favorited public tracks' })
      .exactOptional(),
    quota: z
      .object({
        unlimited_upload_quota: z
          .boolean()
          .meta({ description: 'unlimited upload quota.' })
          .exactOptional(),
        upload_seconds_used: z.int().meta({ description: 'upload seconds used.' }).exactOptional(),
      })
      .meta({ description: "user's upload quota" })
      .exactOptional(),
    reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
    subscriptions: z
      .any()
      .meta({ description: 'a list subscriptions associated with the user' })
      .exactOptional(),
    track_count: z.int().meta({ description: 'number of public tracks.' }).exactOptional(),
    uri: z.string().meta({ description: 'API resource URL.' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
    website: z.string().meta({ description: 'a URL to the website.' }).exactOptional(),
    website_title: z
      .string()
      .meta({ description: 'a custom title for the website.' })
      .exactOptional(),
  })
  .meta({ description: 'SoundCloud Complete User object' })

export type CompleteUserSchema = z.infer<typeof CompleteUserSchema>

export const ConnectionSchema = z.object({
  created_at: z.string().meta({ description: 'Created timestamp.' }).exactOptional(),
  display_name: z.string().meta({ description: 'Full Name.' }).exactOptional(),
  id: z.int().meta({ description: 'Unique identifier' }).exactOptional(),
  kind: z.string().meta({ description: 'Kind of resource.' }).exactOptional(),
  post_favorite: z.boolean().meta({ deprecated: true }).exactOptional(),
  post_publish: z.boolean().meta({ deprecated: true }).exactOptional(),
  service: z.string().meta({ description: 'Service.' }).exactOptional(),
  type: z.string().meta({ description: 'Type.' }).exactOptional(),
  uri: z.string().meta({ description: 'The external link URI.' }).exactOptional(),
})

export type ConnectionSchema = z.infer<typeof ConnectionSchema>

export const ConnectionsSchema = z.array(ConnectionSchema)

export type ConnectionsSchema = z.infer<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = z.object({
  playlist: z
    .object({
      description: z.string().meta({ description: 'Description of the playlist' }).exactOptional(),
      sharing: z
        .enum(['public', 'private'])
        .meta({ description: 'public or private' })
        .exactOptional(),
      title: z.string().meta({ description: 'Title of the playlist' }).exactOptional(),
      tracks: z
        .array(z.object({ id: z.string().meta({ description: 'SoundCloud track id' }) }))
        .meta({ description: 'List of tracks to add to playlist' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CreateUpdatePlaylistRequestSchema = z.infer<typeof CreateUpdatePlaylistRequestSchema>

export const ErrorSchema = z.object({
  code: z.int().exactOptional(),
  error: z.string().nullable().meta({ deprecated: true }).exactOptional(),
  errors: z.array(z.any()).meta({ deprecated: true }).exactOptional(),
  link: z.string().exactOptional(),
  message: z.string().exactOptional(),
  status: z.string().meta({ deprecated: true }).exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const FoundSchema = z.object({
  location: z.string().meta({ description: 'Location URL of the resource.' }).exactOptional(),
  status: z.string().meta({ description: 'Status code.' }).exactOptional(),
})

export type FoundSchema = z.infer<typeof FoundSchema>

export const MetaUsersSchema = z.object({
  collection: z.array(MetaUserSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type MetaUsersSchema = z.infer<typeof MetaUsersSchema>

export const PasswordSchema = z
  .object({
    client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
    client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
    grant_type: z.literal('password').exactOptional(),
    password: z.string().meta({ description: 'User password' }).exactOptional(),
    redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
    user_name: z.string().meta({ description: 'User name' }).exactOptional(),
  })
  .meta({ deprecated: true })

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const PlaylistsSchema = z.object({
  collection: z.array(PlaylistSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type PlaylistsSchema = z.infer<typeof PlaylistsSchema>

export const PlaylistsArraySchema = z.array(PlaylistSchema).meta({ deprecated: true })

export type PlaylistsArraySchema = z.infer<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = z.object({
  client_id: z.string().meta({ description: 'Client ID' }).exactOptional(),
  client_secret: z.string().meta({ description: 'Client secret' }).exactOptional(),
  grant_type: z.literal('refresh_token').exactOptional(),
  redirect_uri: z.string().meta({ description: 'Redirect URI' }).exactOptional(),
  refresh_token: z.string().meta({ description: 'Refresh token' }).exactOptional(),
})

export type RefreshTokenSchema = z.infer<typeof RefreshTokenSchema>

export const StreamsSchema = z.object({
  hls_mp3_128_url: z.string().exactOptional(),
  hls_opus_64_url: z.string().exactOptional(),
  http_mp3_128_url: z.string().exactOptional(),
  preview_mp3_128_url: z.string().exactOptional(),
})

export type StreamsSchema = z.infer<typeof StreamsSchema>

export const TooManyRequestsSchema = z.intersection(
  ErrorSchema,
  z.object({ spam_warning_urn: z.string().exactOptional() }),
)

export type TooManyRequestsSchema = z.infer<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = z.object({
  'track[artwork_data]': z.file().exactOptional(),
  'track[asset_data]': z.file().exactOptional(),
  'track[commentable]': z.boolean().default(true).exactOptional(),
  'track[description]': z.string().exactOptional(),
  'track[downloadable]': z.boolean().default(true).exactOptional(),
  'track[embeddable_by]': z
    .enum(['all', 'me', 'none'])
    .meta({ description: 'who can embed this track "all", "me", or "none"' })
    .exactOptional(),
  'track[genre]': z.string().exactOptional(),
  'track[isrc]': z.string().exactOptional(),
  'track[label_name]': z.string().exactOptional(),
  'track[license]': z
    .enum([
      'no-rights-reserved',
      'all-rights-reserved',
      'cc-by',
      'cc-by-nc',
      'cc-by-nd',
      'cc-by-sa',
      'cc-by-nc-nd',
      'cc-by-nc-sa',
    ])
    .meta({
      description:
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    })
    .exactOptional(),
  'track[permalink]': z.string().exactOptional(),
  'track[purchase_url]': z.string().exactOptional(),
  'track[release]': z.string().exactOptional(),
  'track[release_date]': z
    .string()
    .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
    .exactOptional(),
  'track[sharing]': z.enum(['public', 'private']).default('public').exactOptional(),
  'track[streamable]': z.boolean().default(true).exactOptional(),
  'track[tag_list]': z
    .string()
    .meta({
      description:
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    })
    .exactOptional(),
  'track[title]': z.string().exactOptional(),
})

export type TrackDataRequestSchema = z.infer<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = z.object({
  track: z
    .object({
      commentable: z.boolean().default(true).exactOptional(),
      description: z.string().exactOptional(),
      downloadable: z.boolean().default(true).exactOptional(),
      embeddable_by: z
        .enum(['all', 'me', 'none'])
        .meta({ description: 'who can embed this track "all", "me", or "none"' })
        .exactOptional(),
      genre: z.string().exactOptional(),
      isrc: z.string().exactOptional(),
      label_name: z.string().exactOptional(),
      license: z
        .enum([
          'no-rights-reserved',
          'all-rights-reserved',
          'cc-by',
          'cc-by-nc',
          'cc-by-nd',
          'cc-by-sa',
          'cc-by-nc-nd',
          'cc-by-nc-sa',
        ])
        .meta({
          description:
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
        })
        .exactOptional(),
      permalink: z.string().exactOptional(),
      purchase_url: z.string().exactOptional(),
      release: z.string().exactOptional(),
      release_date: z
        .string()
        .meta({ description: 'string, formatted as yyyy-mm-dd, representing release date' })
        .exactOptional(),
      sharing: z.enum(['public', 'private']).default('public').exactOptional(),
      streamable: z.boolean().default(true).exactOptional(),
      tag_list: z
        .string()
        .meta({
          description:
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
        })
        .exactOptional(),
      title: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type TrackMetadataRequestSchema = z.infer<typeof TrackMetadataRequestSchema>

export const TracksSchema = z.object({
  collection: z.array(TrackSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type TracksSchema = z.infer<typeof TracksSchema>

export const TracksListSchema = z.array(TrackSchema).meta({ deprecated: true })

export type TracksListSchema = z.infer<typeof TracksListSchema>

export const UserSchema = z
  .object({
    avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
    city: z.string().meta({ description: 'city' }).exactOptional(),
    country: z.string().meta({ description: 'country' }).exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'profile creation datetime' })
      .exactOptional(),
    description: z.string().meta({ description: 'description' }).exactOptional(),
    discogs_name: z.string().meta({ description: 'discogs name' }).exactOptional(),
    first_name: z.string().meta({ description: 'first name' }).exactOptional(),
    followers_count: z.int().meta({ description: 'number of followers' }).exactOptional(),
    followings_count: z.int().meta({ description: 'number of followed users' }).exactOptional(),
    full_name: z.string().meta({ description: 'first and last name' }).exactOptional(),
    id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
    kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
    last_modified: z.iso
      .datetime({ offset: true })
      .meta({ description: 'last modified datetime' })
      .exactOptional(),
    last_name: z.string().meta({ description: 'last name' }).exactOptional(),
    myspace_name: z
      .string()
      .meta({ description: 'myspace name', deprecated: true })
      .exactOptional(),
    permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
    permalink_url: z
      .string()
      .meta({ description: 'URL to the SoundCloud.com page' })
      .exactOptional(),
    plan: z.string().meta({ description: 'subscription plan of the user' }).exactOptional(),
    playlist_count: z.int().meta({ description: 'number of public playlists' }).exactOptional(),
    public_favorites_count: z
      .int()
      .meta({ description: 'number of favorited public tracks' })
      .exactOptional(),
    reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
    subscriptions: z
      .any()
      .meta({ description: 'a list subscriptions associated with the user', deprecated: true })
      .exactOptional(),
    track_count: z.int().meta({ description: 'number of public tracks' }).exactOptional(),
    uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
    username: z.string().meta({ description: 'username' }).exactOptional(),
    website: z.string().meta({ description: 'a URL to the website' }).exactOptional(),
    website_title: z
      .string()
      .meta({ description: 'a custom title for the website' })
      .exactOptional(),
  })
  .meta({ description: 'SoundCloud User object' })

export type UserSchema = z.infer<typeof UserSchema>

export const UsersSchema = z.object({
  collection: z.array(UserSchema).exactOptional(),
  next_href: z.string().exactOptional(),
})

export type UsersSchema = z.infer<typeof UsersSchema>

export const UsersListSchema = z
  .array(
    z
      .object({
        avatar_url: z.string().meta({ description: 'URL to a JPEG image' }).exactOptional(),
        city: z.string().meta({ description: 'city' }).exactOptional(),
        country: z.string().meta({ description: 'country' }).exactOptional(),
        description: z.string().meta({ description: 'description' }).exactOptional(),
        discogs_name: z.string().meta({ description: 'discogs name' }).exactOptional(),
        first_name: z.string().meta({ description: 'first name' }).exactOptional(),
        followers_count: z.int().meta({ description: 'number of followers' }).exactOptional(),
        followings_count: z.int().meta({ description: 'number of followed users' }).exactOptional(),
        full_name: z.string().meta({ description: 'first and last name' }).exactOptional(),
        id: z.int().meta({ description: 'unique identifier' }).exactOptional(),
        kind: z.string().meta({ description: 'kind of resource' }).exactOptional(),
        last_modified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'last modified datetime' })
          .exactOptional(),
        last_name: z.string().meta({ description: 'last name' }).exactOptional(),
        myspace_name: z
          .string()
          .meta({ description: 'myspace name', deprecated: true })
          .exactOptional(),
        permalink: z.string().meta({ description: 'permalink of the resource' }).exactOptional(),
        permalink_url: z
          .string()
          .meta({ description: 'URL to the SoundCloud.com page' })
          .exactOptional(),
        plan: z.string().meta({ description: 'subscription plan of the user' }).exactOptional(),
        playlist_count: z.int().meta({ description: 'number of public playlists' }).exactOptional(),
        public_favorites_count: z
          .int()
          .meta({ description: 'number of favorited public tracks' })
          .exactOptional(),
        reposts_count: z.int().meta({ description: 'number of reposts from user' }).exactOptional(),
        subscriptions: z
          .any()
          .meta({ description: 'a list subscriptions associated with the user', deprecated: true })
          .exactOptional(),
        track_count: z.int().meta({ description: 'number of public tracks' }).exactOptional(),
        uri: z.string().meta({ description: 'API resource URL' }).exactOptional(),
        username: z.string().meta({ description: 'username' }).exactOptional(),
        website: z.string().meta({ description: 'a URL to the website' }).exactOptional(),
        website_title: z
          .string()
          .meta({ description: 'a custom title for the website' })
          .exactOptional(),
      })
      .meta({ description: 'SoundCloud User object' }),
  )
  .meta({ deprecated: true })

export type UsersListSchema = z.infer<typeof UsersListSchema>

export const WebProfilesSchema = z
  .array(
    z.object({
      created_at: z
        .string()
        .meta({ description: 'Timestamp of when the link was added to the profile.' })
        .exactOptional(),
      id: z.int().meta({ description: 'Id' }).exactOptional(),
      kind: z.string().meta({ description: 'Kind' }).exactOptional(),
      service: z.string().meta({ description: 'Service or platform' }).exactOptional(),
      title: z.string().meta({ description: "Link's title" }).exactOptional(),
      url: z.string().meta({ description: 'URL of the external link' }).exactOptional(),
      username: z
        .string()
        .meta({ description: 'Username extracted from the external link' })
        .exactOptional(),
    }),
  )
  .meta({ description: "User's links added to their profile" })

export type WebProfilesSchema = z.infer<typeof WebProfilesSchema>
