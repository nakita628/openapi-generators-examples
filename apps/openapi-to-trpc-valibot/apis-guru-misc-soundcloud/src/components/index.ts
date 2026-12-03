import * as v from 'valibot'

export const MetaUserSchema = v.pipe(
  v.nullable(
    v.partial(
      v.object({
        avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('profile creation datetime'),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
        kind: v.pipe(v.string(), v.description('kind of resource')),
        last_modified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('last modified datetime'),
        ),
        permalink: v.pipe(v.string(), v.description('permalink of the resource')),
        permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
        uri: v.pipe(v.string(), v.description('API resource URL')),
        username: v.pipe(v.string(), v.description('username')),
      }),
    ),
  ),
  v.description('SoundCloud User object.'),
)

export type MetaUserSchema = v.InferOutput<typeof MetaUserSchema>

export const TrackSchema = v.pipe(
  v.partial(
    v.object({
      access: v.pipe(
        v.nullable(v.picklist(['playable', 'preview', 'blocked'])),
        v.description(
          'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
        ),
      ),
      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      available_country_codes: v.pipe(
        v.string(),
        v.description('List of countries where track is available.'),
      ),
      bpm: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tempo.')),
      comment_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of comments.')),
      commentable: v.pipe(v.boolean(), v.description('Is commentable.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      description: v.pipe(v.string(), v.description('Track description.')),
      download_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('NUmber of downloads.'),
      ),
      download_url: v.pipe(v.string(), v.description('URL to download a track.')),
      downloadable: v.pipe(v.string(), v.description('Is downloadable.')),
      duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Track duration.')),
      embeddable_by: v.pipe(
        v.string(),
        v.description('Embeddable by.'),
        v.metadata({ deprecated: true }),
      ),
      favoritings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of favoritings.'),
      ),
      genre: v.pipe(v.string(), v.description('Genre')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Track identifier.')),
      isrc: v.pipe(v.string(), v.description('ISRC code.')),
      key_signature: v.pipe(v.string(), v.description('Key signature.')),
      kind: v.pipe(v.string(), v.description('Type of object (track).')),
      label_name: v.pipe(v.string(), v.description('Label user name.')),
      license: v.pipe(v.string(), v.description('License')),
      permalink_url: v.pipe(v.string(), v.description('Permalink URL.')),
      playback_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of plays.')),
      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
      release: v.pipe(v.string(), v.description('Release.')),
      release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
      release_month: v.pipe(v.pipe(v.number(), v.integer()), v.description('Month of release.')),
      release_year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of release.')),
      reposts_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of reposts.')),
      secret_uri: v.pipe(v.string(), v.description('Secret URL.')),
      sharing: v.pipe(v.string(), v.description('Type of sharing (public/private).')),
      stream_url: v.pipe(v.string(), v.description('URL to stream.')),
      streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
      tag_list: v.pipe(v.string(), v.description('Tags.')),
      title: v.pipe(v.string(), v.description('Track title.')),
      uri: v.pipe(v.string(), v.description('Track URI.')),
      user: v.pipe(MetaUserSchema, v.description('User who uploaded a track')),
      user_favorite: v.pipe(v.boolean(), v.description("Is user's favourite.")),
      user_playback_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of plays by a user.'),
      ),
      waveform_url: v.pipe(v.string(), v.description('Waveform URL.')),
    }),
  ),
  v.description('Soundcloud Track object.'),
)

export type TrackSchema = v.InferOutput<typeof TrackSchema>

export const PlaylistSchema = v.pipe(
  v.partial(
    v.object({
      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      description: v.pipe(v.string(), v.description('Playlist description.')),
      downloadable: v.pipe(v.boolean(), v.description('is downloadable.')),
      duration: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist duration.')),
      ean: v.pipe(v.string(), v.description('European Article Number.')),
      embeddable_by: v.pipe(v.string(), v.description('Embeddable by.')),
      genre: v.pipe(v.string(), v.description('Playlist genre.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Playlist identifier.')),
      kind: v.pipe(v.string(), v.description('Type of Soundcloud object (playlist).')),
      label: MetaUserSchema,
      label_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Label user identifier.')),
      label_name: v.pipe(v.string(), v.description('Label name.')),
      last_modified: v.pipe(v.string(), v.description('Last modified timestamp.')),
      license: v.pipe(v.string(), v.description('License.')),
      likes_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of playlist likes.'),
      ),
      permalink: v.pipe(v.string(), v.description('Playlist permalink.')),
      permalink_url: v.pipe(v.string(), v.description('Playlist permalink URL.')),
      playlist_type: v.pipe(v.string(), v.description('Type of playlist.')),
      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
      release: v.pipe(v.string(), v.description('Release.')),
      release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
      release_month: v.pipe(v.pipe(v.number(), v.integer()), v.description('Month of release.')),
      release_year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year of release.')),
      sharing: v.pipe(v.string(), v.description('Type of sharing (private/public).')),
      streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
      tag_list: v.pipe(v.string(), v.description('Tags.')),
      tags: v.pipe(v.nullable(v.string()), v.description('Tags.')),
      title: v.pipe(v.string(), v.description('Playlist title.')),
      track_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of tracks.')),
      tracks: v.pipe(v.array(TrackSchema), v.description('List of tracks.')),
      tracks_uri: v.pipe(v.nullable(v.string()), v.description('tracks URI.')),
      type: v.pipe(v.string(), v.description('Playlist type.')),
      uri: v.pipe(v.string(), v.description('Playlist URI.')),
      user: MetaUserSchema,
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier.')),
    }),
  ),
  v.description('Soundcloud Playlist Object'),
)

export type PlaylistSchema = v.InferOutput<typeof PlaylistSchema>

export const ActivitiesSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.array(
        v.partial(
          v.object({
            created_at: v.pipe(v.string(), v.description('Created timestamp.')),
            origin: v.pipe(v.union([TrackSchema, PlaylistSchema]), v.description('Origin.')),
            type: v.pipe(v.string(), v.description('Type of activity (track).')),
          }),
        ),
      ),
      future_href: v.string(),
      next_href: v.string(),
    }),
  ),
  v.description("User's activities."),
)

export type ActivitiesSchema = v.InferOutput<typeof ActivitiesSchema>

export const AuthorizationCodeSchema = v.partial(
  v.object({
    authorization_code: v.pipe(v.string(), v.description('Authorization code')),
    client_id: v.pipe(v.string(), v.description('Client ID')),
    client_secret: v.pipe(v.string(), v.description('Client secret')),
    grant_type: v.picklist(['authorization_code', 'client_credentials']),
    redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
  }),
)

export type AuthorizationCodeSchema = v.InferOutput<typeof AuthorizationCodeSchema>

export const CommentSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(v.string(), v.description('Comment body.')),
      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Identifier.')),
      kind: v.pipe(v.string(), v.description('Kind (comment).')),
      timestamp: v.pipe(v.string(), v.description('Timestamp.')),
      track_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("Track's identifier.")),
      uri: v.pipe(v.string(), v.description("Comment's URL.")),
      user: v.pipe(
        v.partial(
          v.object({
            avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
            followers_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of followers.'),
            ),
            followings_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of followed users.'),
            ),
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
            kind: v.pipe(v.string(), v.description('kind of resource.')),
            last_modified: v.pipe(v.string(), v.description('last modified timestamp.')),
            permalink: v.pipe(v.string(), v.description('permalink of the resource.')),
            permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page.')),
            reposts_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('number of reposts from user'),
            ),
            uri: v.pipe(v.string(), v.description('API resource URL.')),
            username: v.pipe(v.string(), v.description('username')),
          }),
        ),
        v.description('SoundCloud User object'),
      ),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("User's identifier.")),
    }),
  ),
  v.description("User's Comment"),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>

export const CommentsSchema = v.partial(
  v.object({ collection: v.array(CommentSchema), next_href: v.nullable(v.string()) }),
)

export type CommentsSchema = v.InferOutput<typeof CommentsSchema>

export const CommentsListSchema = v.pipe(v.array(CommentSchema), v.metadata({ deprecated: true }))

export type CommentsListSchema = v.InferOutput<typeof CommentsListSchema>

export const CompleteUserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
      city: v.pipe(v.string(), v.description('city.')),
      country: v.pipe(v.string(), v.description('country.')),
      description: v.pipe(v.string(), v.description('description.')),
      discogs_name: v.pipe(v.string(), v.description('discogs name.')),
      first_name: v.pipe(v.string(), v.description('first name.')),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followers.'),
      ),
      followings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followed users.'),
      ),
      full_name: v.pipe(v.string(), v.description('first and last name.')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
      kind: v.pipe(v.string(), v.description('kind of resource.')),
      last_modified: v.pipe(v.string(), v.description('last modified timestamp.')),
      last_name: v.pipe(v.string(), v.description('last name.')),
      locale: v.pipe(v.string(), v.description('locale.')),
      myspace_name: v.pipe(
        v.string(),
        v.description('myspace name'),
        v.metadata({ deprecated: true }),
      ),
      permalink: v.pipe(v.string(), v.description('permalink of the resource.')),
      permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page.')),
      plan: v.pipe(v.string(), v.description('subscription plan of the user.')),
      playlist_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public playlists.'),
      ),
      primary_email_confirmed: v.pipe(v.boolean(), v.description('boolean if email is confirmed.')),
      private_playlists_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of private playlists.'),
      ),
      private_tracks_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of private tracks.'),
      ),
      public_favorites_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of favorited public tracks'),
      ),
      quota: v.pipe(
        v.partial(
          v.object({
            unlimited_upload_quota: v.pipe(v.boolean(), v.description('unlimited upload quota.')),
            upload_seconds_used: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('upload seconds used.'),
            ),
          }),
        ),
        v.description("user's upload quota"),
      ),
      reposts_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of reposts from user'),
      ),
      subscriptions: v.pipe(
        v.any(),
        v.description('a list subscriptions associated with the user'),
      ),
      track_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public tracks.'),
      ),
      uri: v.pipe(v.string(), v.description('API resource URL.')),
      username: v.pipe(v.string(), v.description('username')),
      website: v.pipe(v.string(), v.description('a URL to the website.')),
      website_title: v.pipe(v.string(), v.description('a custom title for the website.')),
    }),
  ),
  v.description('SoundCloud Complete User object'),
)

export type CompleteUserSchema = v.InferOutput<typeof CompleteUserSchema>

export const ConnectionSchema = v.partial(
  v.object({
    created_at: v.pipe(v.string(), v.description('Created timestamp.')),
    display_name: v.pipe(v.string(), v.description('Full Name.')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Unique identifier')),
    kind: v.pipe(v.string(), v.description('Kind of resource.')),
    post_favorite: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    post_publish: v.pipe(v.boolean(), v.metadata({ deprecated: true })),
    service: v.pipe(v.string(), v.description('Service.')),
    type: v.pipe(v.string(), v.description('Type.')),
    uri: v.pipe(v.string(), v.description('The external link URI.')),
  }),
)

export type ConnectionSchema = v.InferOutput<typeof ConnectionSchema>

export const ConnectionsSchema = v.array(ConnectionSchema)

export type ConnectionsSchema = v.InferOutput<typeof ConnectionsSchema>

export const CreateUpdatePlaylistRequestSchema = v.partial(
  v.object({
    playlist: v.partial(
      v.object({
        description: v.pipe(v.string(), v.description('Description of the playlist')),
        sharing: v.pipe(v.picklist(['public', 'private']), v.description('public or private')),
        title: v.pipe(v.string(), v.description('Title of the playlist')),
        tracks: v.pipe(
          v.array(v.object({ id: v.pipe(v.string(), v.description('SoundCloud track id')) })),
          v.description('List of tracks to add to playlist'),
        ),
      }),
    ),
  }),
)

export type CreateUpdatePlaylistRequestSchema = v.InferOutput<
  typeof CreateUpdatePlaylistRequestSchema
>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    error: v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true })),
    errors: v.pipe(v.array(v.any()), v.metadata({ deprecated: true })),
    link: v.string(),
    message: v.string(),
    status: v.pipe(v.string(), v.metadata({ deprecated: true })),
  }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const FoundSchema = v.partial(
  v.object({
    location: v.pipe(v.string(), v.description('Location URL of the resource.')),
    status: v.pipe(v.string(), v.description('Status code.')),
  }),
)

export type FoundSchema = v.InferOutput<typeof FoundSchema>

export const MetaUsersSchema = v.partial(
  v.object({ collection: v.array(MetaUserSchema), next_href: v.string() }),
)

export type MetaUsersSchema = v.InferOutput<typeof MetaUsersSchema>

export const PasswordSchema = v.pipe(
  v.partial(
    v.object({
      client_id: v.pipe(v.string(), v.description('Client ID')),
      client_secret: v.pipe(v.string(), v.description('Client secret')),
      grant_type: v.literal('password'),
      password: v.pipe(v.string(), v.description('User password')),
      redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
      user_name: v.pipe(v.string(), v.description('User name')),
    }),
  ),
  v.metadata({ deprecated: true }),
)

export type PasswordSchema = v.InferOutput<typeof PasswordSchema>

export const PlaylistsSchema = v.partial(
  v.object({ collection: v.array(PlaylistSchema), next_href: v.string() }),
)

export type PlaylistsSchema = v.InferOutput<typeof PlaylistsSchema>

export const PlaylistsArraySchema = v.pipe(
  v.array(PlaylistSchema),
  v.metadata({ deprecated: true }),
)

export type PlaylistsArraySchema = v.InferOutput<typeof PlaylistsArraySchema>

export const RefreshTokenSchema = v.partial(
  v.object({
    client_id: v.pipe(v.string(), v.description('Client ID')),
    client_secret: v.pipe(v.string(), v.description('Client secret')),
    grant_type: v.literal('refresh_token'),
    redirect_uri: v.pipe(v.string(), v.description('Redirect URI')),
    refresh_token: v.pipe(v.string(), v.description('Refresh token')),
  }),
)

export type RefreshTokenSchema = v.InferOutput<typeof RefreshTokenSchema>

export const StreamsSchema = v.partial(
  v.object({
    hls_mp3_128_url: v.string(),
    hls_opus_64_url: v.string(),
    http_mp3_128_url: v.string(),
    preview_mp3_128_url: v.string(),
  }),
)

export type StreamsSchema = v.InferOutput<typeof StreamsSchema>

export const TooManyRequestsSchema = v.intersect([
  ErrorSchema,
  v.partial(v.object({ spam_warning_urn: v.string() })),
])

export type TooManyRequestsSchema = v.InferOutput<typeof TooManyRequestsSchema>

export const TrackDataRequestSchema = v.object({
  'track[artwork_data]': v.optional(v.file()),
  'track[asset_data]': v.optional(v.file()),
  'track[commentable]': v.optional(v.boolean(), true),
  'track[description]': v.optional(v.string()),
  'track[downloadable]': v.optional(v.boolean(), true),
  'track[embeddable_by]': v.optional(
    v.pipe(
      v.picklist(['all', 'me', 'none']),
      v.description('who can embed this track "all", "me", or "none"'),
    ),
  ),
  'track[genre]': v.optional(v.string()),
  'track[isrc]': v.optional(v.string()),
  'track[label_name]': v.optional(v.string()),
  'track[license]': v.optional(
    v.pipe(
      v.picklist([
        'no-rights-reserved',
        'all-rights-reserved',
        'cc-by',
        'cc-by-nc',
        'cc-by-nd',
        'cc-by-sa',
        'cc-by-nc-nd',
        'cc-by-nc-sa',
      ]),
      v.description(
        'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
      ),
    ),
  ),
  'track[permalink]': v.optional(v.string()),
  'track[purchase_url]': v.optional(v.string()),
  'track[release]': v.optional(v.string()),
  'track[release_date]': v.optional(
    v.pipe(v.string(), v.description('string, formatted as yyyy-mm-dd, representing release date')),
  ),
  'track[sharing]': v.optional(v.picklist(['public', 'private']), 'public'),
  'track[streamable]': v.optional(v.boolean(), true),
  'track[tag_list]': v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
      ),
    ),
  ),
  'track[title]': v.optional(v.string()),
})

export type TrackDataRequestSchema = v.InferOutput<typeof TrackDataRequestSchema>

export const TrackMetadataRequestSchema = v.partial(
  v.object({
    track: v.object({
      commentable: v.optional(v.boolean(), true),
      description: v.optional(v.string()),
      downloadable: v.optional(v.boolean(), true),
      embeddable_by: v.optional(
        v.pipe(
          v.picklist(['all', 'me', 'none']),
          v.description('who can embed this track "all", "me", or "none"'),
        ),
      ),
      genre: v.optional(v.string()),
      isrc: v.optional(v.string()),
      label_name: v.optional(v.string()),
      license: v.optional(
        v.pipe(
          v.picklist([
            'no-rights-reserved',
            'all-rights-reserved',
            'cc-by',
            'cc-by-nc',
            'cc-by-nd',
            'cc-by-sa',
            'cc-by-nc-nd',
            'cc-by-nc-sa',
          ]),
          v.description(
            'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
          ),
        ),
      ),
      permalink: v.optional(v.string()),
      purchase_url: v.optional(v.string()),
      release: v.optional(v.string()),
      release_date: v.optional(
        v.pipe(
          v.string(),
          v.description('string, formatted as yyyy-mm-dd, representing release date'),
        ),
      ),
      sharing: v.optional(v.picklist(['public', 'private']), 'public'),
      streamable: v.optional(v.boolean(), true),
      tag_list: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
          ),
        ),
      ),
      title: v.optional(v.string()),
    }),
  }),
)

export type TrackMetadataRequestSchema = v.InferOutput<typeof TrackMetadataRequestSchema>

export const TracksSchema = v.partial(
  v.object({ collection: v.array(TrackSchema), next_href: v.string() }),
)

export type TracksSchema = v.InferOutput<typeof TracksSchema>

export const TracksListSchema = v.pipe(v.array(TrackSchema), v.metadata({ deprecated: true }))

export type TracksListSchema = v.InferOutput<typeof TracksListSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
      city: v.pipe(v.string(), v.description('city')),
      country: v.pipe(v.string(), v.description('country')),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('profile creation datetime'),
      ),
      description: v.pipe(v.string(), v.description('description')),
      discogs_name: v.pipe(v.string(), v.description('discogs name')),
      first_name: v.pipe(v.string(), v.description('first name')),
      followers_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followers'),
      ),
      followings_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of followed users'),
      ),
      full_name: v.pipe(v.string(), v.description('first and last name')),
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
      kind: v.pipe(v.string(), v.description('kind of resource')),
      last_modified: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('last modified datetime'),
      ),
      last_name: v.pipe(v.string(), v.description('last name')),
      myspace_name: v.pipe(
        v.string(),
        v.description('myspace name'),
        v.metadata({ deprecated: true }),
      ),
      permalink: v.pipe(v.string(), v.description('permalink of the resource')),
      permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
      plan: v.pipe(v.string(), v.description('subscription plan of the user')),
      playlist_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public playlists'),
      ),
      public_favorites_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of favorited public tracks'),
      ),
      reposts_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of reposts from user'),
      ),
      subscriptions: v.pipe(
        v.any(),
        v.description('a list subscriptions associated with the user'),
        v.metadata({ deprecated: true }),
      ),
      track_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('number of public tracks'),
      ),
      uri: v.pipe(v.string(), v.description('API resource URL')),
      username: v.pipe(v.string(), v.description('username')),
      website: v.pipe(v.string(), v.description('a URL to the website')),
      website_title: v.pipe(v.string(), v.description('a custom title for the website')),
    }),
  ),
  v.description('SoundCloud User object'),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UsersSchema = v.partial(
  v.object({ collection: v.array(UserSchema), next_href: v.string() }),
)

export type UsersSchema = v.InferOutput<typeof UsersSchema>

export const UsersListSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          avatar_url: v.pipe(v.string(), v.description('URL to a JPEG image')),
          city: v.pipe(v.string(), v.description('city')),
          country: v.pipe(v.string(), v.description('country')),
          description: v.pipe(v.string(), v.description('description')),
          discogs_name: v.pipe(v.string(), v.description('discogs name')),
          first_name: v.pipe(v.string(), v.description('first name')),
          followers_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of followers'),
          ),
          followings_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of followed users'),
          ),
          full_name: v.pipe(v.string(), v.description('first and last name')),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('unique identifier')),
          kind: v.pipe(v.string(), v.description('kind of resource')),
          last_modified: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('last modified datetime'),
          ),
          last_name: v.pipe(v.string(), v.description('last name')),
          myspace_name: v.pipe(
            v.string(),
            v.description('myspace name'),
            v.metadata({ deprecated: true }),
          ),
          permalink: v.pipe(v.string(), v.description('permalink of the resource')),
          permalink_url: v.pipe(v.string(), v.description('URL to the SoundCloud.com page')),
          plan: v.pipe(v.string(), v.description('subscription plan of the user')),
          playlist_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of public playlists'),
          ),
          public_favorites_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of favorited public tracks'),
          ),
          reposts_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of reposts from user'),
          ),
          subscriptions: v.pipe(
            v.any(),
            v.description('a list subscriptions associated with the user'),
            v.metadata({ deprecated: true }),
          ),
          track_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('number of public tracks'),
          ),
          uri: v.pipe(v.string(), v.description('API resource URL')),
          username: v.pipe(v.string(), v.description('username')),
          website: v.pipe(v.string(), v.description('a URL to the website')),
          website_title: v.pipe(v.string(), v.description('a custom title for the website')),
        }),
      ),
      v.description('SoundCloud User object'),
    ),
  ),
  v.metadata({ deprecated: true }),
)

export type UsersListSchema = v.InferOutput<typeof UsersListSchema>

export const WebProfilesSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        created_at: v.pipe(
          v.string(),
          v.description('Timestamp of when the link was added to the profile.'),
        ),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id')),
        kind: v.pipe(v.string(), v.description('Kind')),
        service: v.pipe(v.string(), v.description('Service or platform')),
        title: v.pipe(v.string(), v.description("Link's title")),
        url: v.pipe(v.string(), v.description('URL of the external link')),
        username: v.pipe(v.string(), v.description('Username extracted from the external link')),
      }),
    ),
  ),
  v.description("User's links added to their profile"),
)

export type WebProfilesSchema = v.InferOutput<typeof WebProfilesSchema>
