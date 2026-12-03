import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const MetaUserSchema = Schema.NullOr(
  Schema.Struct({
    avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'profile creation datetime' }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
    ),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
    last_modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'last modified datetime' }),
    ),
    permalink: Schema.optionalKey(
      Schema.String.annotate({ description: 'permalink of the resource' }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
    ),
    uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
    username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  }),
).annotate({ description: 'SoundCloud User object.' })

export type MetaUserSchema = Schema.Schema.Type<typeof MetaUserSchema>

export const TrackSchema = Schema.Struct({
  access: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['playable', 'preview', 'blocked'])).annotate({
      description:
        'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
    }),
  ),
  artwork_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  available_country_codes: Schema.optionalKey(
    Schema.String.annotate({ description: 'List of countries where track is available.' }),
  ),
  bpm: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Tempo.' })),
  comment_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of comments.' }),
  ),
  commentable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is commentable.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Track description.' })),
  download_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'NUmber of downloads.' }),
  ),
  download_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to download a track.' }),
  ),
  downloadable: Schema.optionalKey(Schema.String.annotate({ description: 'Is downloadable.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Track duration.' }),
  ),
  embeddable_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'Embeddable by.', jsonSchemaDeprecated: true }),
  ),
  favoritings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of favoritings.' }),
  ),
  genre: Schema.optionalKey(Schema.String.annotate({ description: 'Genre' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Track identifier.' }),
  ),
  isrc: Schema.optionalKey(Schema.String.annotate({ description: 'ISRC code.' })),
  key_signature: Schema.optionalKey(Schema.String.annotate({ description: 'Key signature.' })),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Type of object (track).' })),
  label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label user name.' })),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'License' })),
  permalink_url: Schema.optionalKey(Schema.String.annotate({ description: 'Permalink URL.' })),
  playback_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays.' }),
  ),
  purchase_title: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase title.' })),
  purchase_url: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase URL.' })),
  release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
  release_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
  ),
  release_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
  ),
  release_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of reposts.' }),
  ),
  secret_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Secret URL.' })),
  sharing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of sharing (public/private).' }),
  ),
  stream_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to stream.' })),
  streamable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is streamable.' })),
  tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Track title.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Track URI.' })),
  user: Schema.optionalKey(MetaUserSchema.annotate({ description: 'User who uploaded a track' })),
  user_favorite: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Is user's favourite." }),
  ),
  user_playback_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays by a user.' }),
  ),
  waveform_url: Schema.optionalKey(Schema.String.annotate({ description: 'Waveform URL.' })),
}).annotate({ description: 'Soundcloud Track object.' })

export type TrackSchema = Schema.Schema.Type<typeof TrackSchema>

export const PlaylistSchema = Schema.Struct({
  artwork_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist description.' })),
  downloadable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is downloadable.' })),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist duration.' }),
  ),
  ean: Schema.optionalKey(Schema.String.annotate({ description: 'European Article Number.' })),
  embeddable_by: Schema.optionalKey(Schema.String.annotate({ description: 'Embeddable by.' })),
  genre: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist genre.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist identifier.' }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of Soundcloud object (playlist).' }),
  ),
  label: Schema.optionalKey(MetaUserSchema),
  label_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Label user identifier.' }),
  ),
  label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
  last_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last modified timestamp.' }),
  ),
  license: Schema.optionalKey(Schema.String.annotate({ description: 'License.' })),
  likes_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of playlist likes.' }),
  ),
  permalink: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist permalink.' })),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Playlist permalink URL.' }),
  ),
  playlist_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of playlist.' })),
  purchase_title: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase title.' })),
  purchase_url: Schema.optionalKey(Schema.String.annotate({ description: 'Purchase URL.' })),
  release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
  release_day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
  ),
  release_month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Month of release.' }),
  ),
  release_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
  ),
  sharing: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of sharing (private/public).' }),
  ),
  streamable: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is streamable.' })),
  tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
  tags: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'Tags.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist title.' })),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of tracks.' }),
  ),
  tracks: Schema.optionalKey(
    Schema.Array(TrackSchema).annotate({ description: 'List of tracks.' }),
  ),
  tracks_uri: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'tracks URI.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist type.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist URI.' })),
  user: Schema.optionalKey(MetaUserSchema),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier.' }),
  ),
}).annotate({ description: 'Soundcloud Playlist Object' })

export type PlaylistSchema = Schema.Schema.Type<typeof PlaylistSchema>

export const ActivitiesSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        created_at: Schema.optionalKey(
          Schema.String.annotate({ description: 'Created timestamp.' }),
        ),
        origin: Schema.optionalKey(
          Schema.Union([TrackSchema, PlaylistSchema]).annotate({ description: 'Origin.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: 'Type of activity (track).' }),
        ),
      }),
    ),
  ),
  future_href: Schema.optionalKey(Schema.String),
  next_href: Schema.optionalKey(Schema.String),
}).annotate({ description: "User's activities." })

export type ActivitiesSchema = Schema.Schema.Type<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = Schema.Struct({
  authorization_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization code' }),
  ),
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literals(['authorization_code', 'client_credentials'])),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
})

export type AuthorizationCodeSchema = Schema.Schema.Type<typeof AuthorizationCodeSchema>

export const CommentSchema = Schema.Struct({
  body: Schema.optionalKey(Schema.String.annotate({ description: 'Comment body.' })),
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Identifier.' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind (comment).' })),
  timestamp: Schema.optionalKey(Schema.String.annotate({ description: 'Timestamp.' })),
  track_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Track's identifier." }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: "Comment's URL." })),
  user: Schema.optionalKey(
    Schema.Struct({
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to a JPEG image.' }),
      ),
      followers_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers.' }),
      ),
      followings_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users.' }),
      ),
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
      ),
      kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource.' })),
      last_modified: Schema.optionalKey(
        Schema.String.annotate({ description: 'last modified timestamp.' }),
      ),
      permalink: Schema.optionalKey(
        Schema.String.annotate({ description: 'permalink of the resource.' }),
      ),
      permalink_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to the SoundCloud.com page.' }),
      ),
      reposts_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'number of reposts from user',
        }),
      ),
      uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL.' })),
      username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
    }).annotate({ description: 'SoundCloud User object' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "User's identifier." }),
  ),
}).annotate({ description: "User's Comment" })

export type CommentSchema = Schema.Schema.Type<typeof CommentSchema>

export const CommentsSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(CommentSchema)),
  next_href: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type CommentsSchema = Schema.Schema.Type<typeof CommentsSchema>

export const CommentsListSchema = Schema.Array(CommentSchema).annotate({
  jsonSchemaDeprecated: true,
})

export type CommentsListSchema = Schema.Schema.Type<typeof CommentsListSchema>

export const CompleteUserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image.' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city.' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country.' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'description.' })),
  discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name.' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name.' })),
  followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers.' }),
  ),
  followings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users.' }),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource.' })),
  last_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'last modified timestamp.' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name.' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'locale.' })),
  myspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
  ),
  permalink: Schema.optionalKey(
    Schema.String.annotate({ description: 'permalink of the resource.' }),
  ),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the SoundCloud.com page.' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription plan of the user.' }),
  ),
  playlist_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists.' }),
  ),
  primary_email_confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'boolean if email is confirmed.' }),
  ),
  private_playlists_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of private playlists.' }),
  ),
  private_tracks_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of private tracks.' }),
  ),
  public_favorites_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of favorited public tracks',
    }),
  ),
  quota: Schema.optionalKey(
    Schema.Struct({
      unlimited_upload_quota: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'unlimited upload quota.' }),
      ),
      upload_seconds_used: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'upload seconds used.' }),
      ),
    }).annotate({ description: "user's upload quota" }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'a list subscriptions associated with the user' }),
  ),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks.' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL.' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website.' })),
  website_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'a custom title for the website.' }),
  ),
}).annotate({ description: 'SoundCloud Complete User object' })

export type CompleteUserSchema = Schema.Schema.Type<typeof CompleteUserSchema>

export const ConnectionSchema = Schema.Struct({
  created_at: Schema.optionalKey(Schema.String.annotate({ description: 'Created timestamp.' })),
  display_name: Schema.optionalKey(Schema.String.annotate({ description: 'Full Name.' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind of resource.' })),
  post_favorite: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  post_publish: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaDeprecated: true })),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Type.' })),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'The external link URI.' })),
})

export type ConnectionSchema = Schema.Schema.Type<typeof ConnectionSchema>

export const ConnectionsSchema = Schema.Array(ConnectionSchema)

export type ConnectionsSchema = Schema.Schema.Type<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = Schema.Struct({
  playlist: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'Description of the playlist' }),
      ),
      sharing: Schema.optionalKey(
        Schema.Literals(['public', 'private']).annotate({ description: 'public or private' }),
      ),
      title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the playlist' })),
      tracks: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({ id: Schema.String.annotate({ description: 'SoundCloud track id' }) }),
        ).annotate({ description: 'List of tracks to add to playlist' }),
      ),
    }),
  ),
})

export type CreateUpdatePlaylistRequestSchema = Schema.Schema.Type<
  typeof CreateUpdatePlaylistRequestSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true })),
  errors: Schema.optionalKey(Schema.Array(Schema.Unknown).annotate({ jsonSchemaDeprecated: true })),
  link: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaDeprecated: true })),
})

export type ErrorSchema = Schema.Schema.Type<typeof ErrorSchema>

export const FoundSchema = Schema.Struct({
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Location URL of the resource.' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status code.' })),
})

export type FoundSchema = Schema.Schema.Type<typeof FoundSchema>

export const MetaUsersSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(MetaUserSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type MetaUsersSchema = Schema.Schema.Type<typeof MetaUsersSchema>

export const PasswordSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literal('password')),
  password: Schema.optionalKey(Schema.String.annotate({ description: 'User password' })),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
  user_name: Schema.optionalKey(Schema.String.annotate({ description: 'User name' })),
}).annotate({ jsonSchemaDeprecated: true })

export type PasswordSchema = Schema.Schema.Type<typeof PasswordSchema>

export const PlaylistsSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(PlaylistSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type PlaylistsSchema = Schema.Schema.Type<typeof PlaylistsSchema>

export const PlaylistsArraySchema = Schema.Array(PlaylistSchema).annotate({
  jsonSchemaDeprecated: true,
})

export type PlaylistsArraySchema = Schema.Schema.Type<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = Schema.Struct({
  client_id: Schema.optionalKey(Schema.String.annotate({ description: 'Client ID' })),
  client_secret: Schema.optionalKey(Schema.String.annotate({ description: 'Client secret' })),
  grant_type: Schema.optionalKey(Schema.Literal('refresh_token')),
  redirect_uri: Schema.optionalKey(Schema.String.annotate({ description: 'Redirect URI' })),
  refresh_token: Schema.optionalKey(Schema.String.annotate({ description: 'Refresh token' })),
})

export type RefreshTokenSchema = Schema.Schema.Type<typeof RefreshTokenSchema>

export const StreamsSchema = Schema.Struct({
  hls_mp3_128_url: Schema.optionalKey(Schema.String),
  hls_opus_64_url: Schema.optionalKey(Schema.String),
  http_mp3_128_url: Schema.optionalKey(Schema.String),
  preview_mp3_128_url: Schema.optionalKey(Schema.String),
})

export type StreamsSchema = Schema.Schema.Type<typeof StreamsSchema>

export const TooManyRequestsSchema = (() => {
  const M0 = ErrorSchema
  const M1 = Schema.Struct({ spam_warning_urn: Schema.optionalKey(Schema.String) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type TooManyRequestsSchema = Schema.Schema.Type<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = Schema.Struct({
  'track[artwork_data]': Schema.optionalKey(Schema.instanceOf(File)),
  'track[asset_data]': Schema.optionalKey(Schema.instanceOf(File)),
  'track[commentable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[description]': Schema.optionalKey(Schema.String),
  'track[downloadable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[embeddable_by]': Schema.optionalKey(
    Schema.Literals(['all', 'me', 'none']).annotate({
      description: 'who can embed this track "all", "me", or "none"',
    }),
  ),
  'track[genre]': Schema.optionalKey(Schema.String),
  'track[isrc]': Schema.optionalKey(Schema.String),
  'track[label_name]': Schema.optionalKey(Schema.String),
  'track[license]': Schema.optionalKey(
    Schema.Literals([
      'no-rights-reserved',
      'all-rights-reserved',
      'cc-by',
      'cc-by-nc',
      'cc-by-nd',
      'cc-by-sa',
      'cc-by-nc-nd',
      'cc-by-nc-sa',
    ]).annotate({
      description:
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    }),
  ),
  'track[permalink]': Schema.optionalKey(Schema.String),
  'track[purchase_url]': Schema.optionalKey(Schema.String),
  'track[release]': Schema.optionalKey(Schema.String),
  'track[release_date]': Schema.optionalKey(
    Schema.String.annotate({
      description: 'string, formatted as yyyy-mm-dd, representing release date',
    }),
  ),
  'track[sharing]': Schema.Literals(['public', 'private']).pipe(
    Schema.withDecodingDefault(Effect.succeed('public')),
  ),
  'track[streamable]': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  'track[tag_list]': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    }),
  ),
  'track[title]': Schema.optionalKey(Schema.String),
})

export type TrackDataRequestSchema = Schema.Schema.Type<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = Schema.Struct({
  track: Schema.Struct({
    commentable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    description: Schema.optionalKey(Schema.String),
    downloadable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    embeddable_by: Schema.optionalKey(
      Schema.Literals(['all', 'me', 'none']).annotate({
        description: 'who can embed this track "all", "me", or "none"',
      }),
    ),
    genre: Schema.optionalKey(Schema.String),
    isrc: Schema.optionalKey(Schema.String),
    label_name: Schema.optionalKey(Schema.String),
    license: Schema.optionalKey(
      Schema.Literals([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ]).annotate({
        description:
          'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      }),
    ),
    permalink: Schema.optionalKey(Schema.String),
    purchase_url: Schema.optionalKey(Schema.String),
    release: Schema.optionalKey(Schema.String),
    release_date: Schema.optionalKey(
      Schema.String.annotate({
        description: 'string, formatted as yyyy-mm-dd, representing release date',
      }),
    ),
    sharing: Schema.Literals(['public', 'private']).pipe(
      Schema.withDecodingDefault(Effect.succeed('public')),
    ),
    streamable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
    tag_list: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      }),
    ),
    title: Schema.optionalKey(Schema.String),
  }),
})

export type TrackMetadataRequestSchema = Schema.Schema.Type<typeof TrackMetadataRequestSchema>

export const TracksSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(TrackSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type TracksSchema = Schema.Schema.Type<typeof TracksSchema>

export const TracksListSchema = Schema.Array(TrackSchema).annotate({ jsonSchemaDeprecated: true })

export type TracksListSchema = Schema.Schema.Type<typeof TracksListSchema>

export const UserSchema = Schema.Struct({
  avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
  city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
  country: Schema.optionalKey(Schema.String.annotate({ description: 'country' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'profile creation datetime' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'description' })),
  discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name' })),
  first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name' })),
  followers_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers' }),
  ),
  followings_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users' }),
  ),
  full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
  ),
  kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
  last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'last modified datetime' }),
  ),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name' })),
  myspace_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
  ),
  permalink: Schema.optionalKey(
    Schema.String.annotate({ description: 'permalink of the resource' }),
  ),
  permalink_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
  ),
  plan: Schema.optionalKey(
    Schema.String.annotate({ description: 'subscription plan of the user' }),
  ),
  playlist_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists' }),
  ),
  public_favorites_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'number of favorited public tracks',
    }),
  ),
  reposts_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
  ),
  subscriptions: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'a list subscriptions associated with the user',
      jsonSchemaDeprecated: true,
    }),
  ),
  track_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks' }),
  ),
  uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website' })),
  website_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'a custom title for the website' }),
  ),
}).annotate({ description: 'SoundCloud User object' })

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const UsersSchema = Schema.Struct({
  collection: Schema.optionalKey(Schema.Array(UserSchema)),
  next_href: Schema.optionalKey(Schema.String),
})

export type UsersSchema = Schema.Schema.Type<typeof UsersSchema>

export const UsersListSchema = Schema.Array(
  Schema.Struct({
    avatar_url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to a JPEG image' })),
    city: Schema.optionalKey(Schema.String.annotate({ description: 'city' })),
    country: Schema.optionalKey(Schema.String.annotate({ description: 'country' })),
    description: Schema.optionalKey(Schema.String.annotate({ description: 'description' })),
    discogs_name: Schema.optionalKey(Schema.String.annotate({ description: 'discogs name' })),
    first_name: Schema.optionalKey(Schema.String.annotate({ description: 'first name' })),
    followers_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followers' }),
    ),
    followings_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of followed users' }),
    ),
    full_name: Schema.optionalKey(Schema.String.annotate({ description: 'first and last name' })),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'unique identifier' }),
    ),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'kind of resource' })),
    last_modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'last modified datetime' }),
    ),
    last_name: Schema.optionalKey(Schema.String.annotate({ description: 'last name' })),
    myspace_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'myspace name', jsonSchemaDeprecated: true }),
    ),
    permalink: Schema.optionalKey(
      Schema.String.annotate({ description: 'permalink of the resource' }),
    ),
    permalink_url: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL to the SoundCloud.com page' }),
    ),
    plan: Schema.optionalKey(
      Schema.String.annotate({ description: 'subscription plan of the user' }),
    ),
    playlist_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public playlists' }),
    ),
    public_favorites_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'number of favorited public tracks',
      }),
    ),
    reposts_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of reposts from user' }),
    ),
    subscriptions: Schema.optionalKey(
      Schema.Unknown.annotate({
        description: 'a list subscriptions associated with the user',
        jsonSchemaDeprecated: true,
      }),
    ),
    track_count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'number of public tracks' }),
    ),
    uri: Schema.optionalKey(Schema.String.annotate({ description: 'API resource URL' })),
    username: Schema.optionalKey(Schema.String.annotate({ description: 'username' })),
    website: Schema.optionalKey(Schema.String.annotate({ description: 'a URL to the website' })),
    website_title: Schema.optionalKey(
      Schema.String.annotate({ description: 'a custom title for the website' }),
    ),
  }).annotate({ description: 'SoundCloud User object' }),
).annotate({ jsonSchemaDeprecated: true })

export type UsersListSchema = Schema.Schema.Type<typeof UsersListSchema>

export const WebProfilesSchema = Schema.Array(
  Schema.Struct({
    created_at: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Timestamp of when the link was added to the profile.',
      }),
    ),
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'Id' })),
    kind: Schema.optionalKey(Schema.String.annotate({ description: 'Kind' })),
    service: Schema.optionalKey(Schema.String.annotate({ description: 'Service or platform' })),
    title: Schema.optionalKey(Schema.String.annotate({ description: "Link's title" })),
    url: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the external link' })),
    username: Schema.optionalKey(
      Schema.String.annotate({ description: 'Username extracted from the external link' }),
    ),
  }),
).annotate({ description: "User's links added to their profile" })

export type WebProfilesSchema = Schema.Schema.Type<typeof WebProfilesSchema>
