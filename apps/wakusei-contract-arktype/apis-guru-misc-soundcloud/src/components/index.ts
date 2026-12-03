import { type } from 'arktype'

export const MetaUserSchema = type(
  type({
    'avatar_url?': type('string').describe('URL to a JPEG image'),
    'created_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('profile creation datetime'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource'),
    'last_modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('last modified datetime'),
    'permalink?': type('string').describe('permalink of the resource'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
    'uri?': type('string').describe('API resource URL'),
    'username?': type('string').describe('username'),
  }),
)
  .or('null')
  .describe('SoundCloud User object.')

export type MetaUserSchema = typeof MetaUserSchema.infer

export const TrackSchema = type({
  'access?': type("'playable' | 'preview' | 'blocked' | null").describe(
    'Level of access the user (logged in or anonymous) has to the track.\n  * `playable` - user is allowed to listen to a full track.\n  * `preview` - user is allowed to preview a track, meaning a snippet is available\n  * `blocked` - user can only see the metadata of a track, no streaming is possible\n',
  ),
  'artwork_url?': type('string').describe('URL to a JPEG image.'),
  'available_country_codes?': type('string').describe(
    'List of countries where track is available.',
  ),
  'bpm?': type('number.integer').describe('Tempo.'),
  'comment_count?': type('number.integer').describe('Number of comments.'),
  'commentable?': type('boolean').describe('Is commentable.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'description?': type('string').describe('Track description.'),
  'download_count?': type('number.integer').describe('NUmber of downloads.'),
  'download_url?': type('string').describe('URL to download a track.'),
  'downloadable?': type('string').describe('Is downloadable.'),
  'duration?': type('number.integer').describe('Track duration.'),
  'embeddable_by?': type('string').describe('Embeddable by.'),
  'favoritings_count?': type('number.integer').describe('Number of favoritings.'),
  'genre?': type('string').describe('Genre'),
  'id?': type('number.integer').describe('Track identifier.'),
  'isrc?': type('string').describe('ISRC code.'),
  'key_signature?': type('string').describe('Key signature.'),
  'kind?': type('string').describe('Type of object (track).'),
  'label_name?': type('string').describe('Label user name.'),
  'license?': type('string').describe('License'),
  'permalink_url?': type('string').describe('Permalink URL.'),
  'playback_count?': type('number.integer').describe('Number of plays.'),
  'purchase_title?': type('string').describe('Purchase title.'),
  'purchase_url?': type('string').describe('Purchase URL.'),
  'release?': type('string').describe('Release.'),
  'release_day?': type('number.integer').describe('Day of release.'),
  'release_month?': type('number.integer').describe('Month of release.'),
  'release_year?': type('number.integer').describe('Year of release.'),
  'reposts_count?': type('number.integer').describe('Number of reposts.'),
  'secret_uri?': type('string').describe('Secret URL.'),
  'sharing?': type('string').describe('Type of sharing (public/private).'),
  'stream_url?': type('string').describe('URL to stream.'),
  'streamable?': type('boolean').describe('Is streamable.'),
  'tag_list?': type('string').describe('Tags.'),
  'title?': type('string').describe('Track title.'),
  'uri?': type('string').describe('Track URI.'),
  'user?': MetaUserSchema.describe('User who uploaded a track'),
  'user_favorite?': type('boolean').describe("Is user's favourite."),
  'user_playback_count?': type('number.integer').describe('Number of plays by a user.'),
  'waveform_url?': type('string').describe('Waveform URL.'),
}).describe('Soundcloud Track object.')

export type TrackSchema = typeof TrackSchema.infer

export const PlaylistSchema = type({
  'artwork_url?': type('string').describe('URL to a JPEG image.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'description?': type('string').describe('Playlist description.'),
  'downloadable?': type('boolean').describe('is downloadable.'),
  'duration?': type('number.integer').describe('Playlist duration.'),
  'ean?': type('string').describe('European Article Number.'),
  'embeddable_by?': type('string').describe('Embeddable by.'),
  'genre?': type('string').describe('Playlist genre.'),
  'id?': type('number.integer').describe('Playlist identifier.'),
  'kind?': type('string').describe('Type of Soundcloud object (playlist).'),
  'label?': MetaUserSchema,
  'label_id?': type('number.integer').describe('Label user identifier.'),
  'label_name?': type('string').describe('Label name.'),
  'last_modified?': type('string').describe('Last modified timestamp.'),
  'license?': type('string').describe('License.'),
  'likes_count?': type('number.integer').describe('Count of playlist likes.'),
  'permalink?': type('string').describe('Playlist permalink.'),
  'permalink_url?': type('string').describe('Playlist permalink URL.'),
  'playlist_type?': type('string').describe('Type of playlist.'),
  'purchase_title?': type('string').describe('Purchase title.'),
  'purchase_url?': type('string').describe('Purchase URL.'),
  'release?': type('string').describe('Release.'),
  'release_day?': type('number.integer').describe('Day of release.'),
  'release_month?': type('number.integer').describe('Month of release.'),
  'release_year?': type('number.integer').describe('Year of release.'),
  'sharing?': type('string').describe('Type of sharing (private/public).'),
  'streamable?': type('boolean').describe('Is streamable.'),
  'tag_list?': type('string').describe('Tags.'),
  'tags?': type('string | null').describe('Tags.'),
  'title?': type('string').describe('Playlist title.'),
  'track_count?': type('number.integer').describe('Count of tracks.'),
  'tracks?': type(TrackSchema).array().describe('List of tracks.'),
  'tracks_uri?': type('string | null').describe('tracks URI.'),
  'type?': type('string').describe('Playlist type.'),
  'uri?': type('string').describe('Playlist URI.'),
  'user?': MetaUserSchema,
  'user_id?': type('number.integer').describe('User identifier.'),
}).describe('Soundcloud Playlist Object')

export type PlaylistSchema = typeof PlaylistSchema.infer

export const ActivitiesSchema = type({
  'collection?': type(
    type({
      'created_at?': type('string').describe('Created timestamp.'),
      'origin?': type(TrackSchema).or(PlaylistSchema).describe('Origin.'),
      'type?': type('string').describe('Type of activity (track).'),
    }),
  ).array(),
  'future_href?': 'string',
  'next_href?': 'string',
}).describe("User's activities.")

export type ActivitiesSchema = typeof ActivitiesSchema.infer

export const AuthorizationCodeSchema = type({
  'authorization_code?': type('string').describe('Authorization code'),
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'authorization_code' | 'client_credentials'",
  'redirect_uri?': type('string').describe('Redirect URI'),
})

export type AuthorizationCodeSchema = typeof AuthorizationCodeSchema.infer

export const CommentSchema = type({
  'body?': type('string').describe('Comment body.'),
  'created_at?': type('string').describe('Created timestamp.'),
  'id?': type('number.integer').describe('Identifier.'),
  'kind?': type('string').describe('Kind (comment).'),
  'timestamp?': type('string').describe('Timestamp.'),
  'track_id?': type('number.integer').describe("Track's identifier."),
  'uri?': type('string').describe("Comment's URL."),
  'user?': type({
    'avatar_url?': type('string').describe('URL to a JPEG image.'),
    'followers_count?': type('number.integer').describe('number of followers.'),
    'followings_count?': type('number.integer').describe('number of followed users.'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource.'),
    'last_modified?': type('string').describe('last modified timestamp.'),
    'permalink?': type('string').describe('permalink of the resource.'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page.'),
    'reposts_count?': type('number.integer').describe('number of reposts from user'),
    'uri?': type('string').describe('API resource URL.'),
    'username?': type('string').describe('username'),
  }).describe('SoundCloud User object'),
  'user_id?': type('number.integer').describe("User's identifier."),
}).describe("User's Comment")

export type CommentSchema = typeof CommentSchema.infer

export const CommentsSchema = type({
  'collection?': type(CommentSchema).array(),
  'next_href?': 'string | null',
})

export type CommentsSchema = typeof CommentsSchema.infer

export const CommentsListSchema = type(CommentSchema).array()

export type CommentsListSchema = typeof CommentsListSchema.infer

export const CompleteUserSchema = type({
  'avatar_url?': type('string').describe('URL to a JPEG image.'),
  'city?': type('string').describe('city.'),
  'country?': type('string').describe('country.'),
  'description?': type('string').describe('description.'),
  'discogs_name?': type('string').describe('discogs name.'),
  'first_name?': type('string').describe('first name.'),
  'followers_count?': type('number.integer').describe('number of followers.'),
  'followings_count?': type('number.integer').describe('number of followed users.'),
  'full_name?': type('string').describe('first and last name.'),
  'id?': type('number.integer').describe('unique identifier'),
  'kind?': type('string').describe('kind of resource.'),
  'last_modified?': type('string').describe('last modified timestamp.'),
  'last_name?': type('string').describe('last name.'),
  'locale?': type('string').describe('locale.'),
  'myspace_name?': type('string').describe('myspace name'),
  'permalink?': type('string').describe('permalink of the resource.'),
  'permalink_url?': type('string').describe('URL to the SoundCloud.com page.'),
  'plan?': type('string').describe('subscription plan of the user.'),
  'playlist_count?': type('number.integer').describe('number of public playlists.'),
  'primary_email_confirmed?': type('boolean').describe('boolean if email is confirmed.'),
  'private_playlists_count?': type('number.integer').describe('number of private playlists.'),
  'private_tracks_count?': type('number.integer').describe('number of private tracks.'),
  'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
  'quota?': type({
    'unlimited_upload_quota?': type('boolean').describe('unlimited upload quota.'),
    'upload_seconds_used?': type('number.integer').describe('upload seconds used.'),
  }).describe("user's upload quota"),
  'reposts_count?': type('number.integer').describe('number of reposts from user'),
  'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
  'track_count?': type('number.integer').describe('number of public tracks.'),
  'uri?': type('string').describe('API resource URL.'),
  'username?': type('string').describe('username'),
  'website?': type('string').describe('a URL to the website.'),
  'website_title?': type('string').describe('a custom title for the website.'),
}).describe('SoundCloud Complete User object')

export type CompleteUserSchema = typeof CompleteUserSchema.infer

export const ConnectionSchema = type({
  'created_at?': type('string').describe('Created timestamp.'),
  'display_name?': type('string').describe('Full Name.'),
  'id?': type('number.integer').describe('Unique identifier'),
  'kind?': type('string').describe('Kind of resource.'),
  'post_favorite?': 'boolean',
  'post_publish?': 'boolean',
  'service?': type('string').describe('Service.'),
  'type?': type('string').describe('Type.'),
  'uri?': type('string').describe('The external link URI.'),
})

export type ConnectionSchema = typeof ConnectionSchema.infer

export const ConnectionsSchema = type(ConnectionSchema).array()

export type ConnectionsSchema = typeof ConnectionsSchema.infer

export const CreateUpdatePlaylistRequestSchema = type({
  'playlist?': type({
    'description?': type('string').describe('Description of the playlist'),
    'sharing?': type("'public' | 'private'").describe('public or private'),
    'title?': type('string').describe('Title of the playlist'),
    'tracks?': type(type({ id: type('string').describe('SoundCloud track id') }))
      .array()
      .describe('List of tracks to add to playlist'),
  }),
})

export type CreateUpdatePlaylistRequestSchema = typeof CreateUpdatePlaylistRequestSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer',
  'error?': 'string | null',
  'errors?': 'unknown[]',
  'link?': 'string',
  'message?': 'string',
  'status?': 'string',
})

export type ErrorSchema = typeof ErrorSchema.infer

export const FoundSchema = type({
  'location?': type('string').describe('Location URL of the resource.'),
  'status?': type('string').describe('Status code.'),
})

export type FoundSchema = typeof FoundSchema.infer

export const MetaUsersSchema = type({
  'collection?': type(MetaUserSchema).array(),
  'next_href?': 'string',
})

export type MetaUsersSchema = typeof MetaUsersSchema.infer

export const PasswordSchema = type({
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'password'",
  'password?': type('string').describe('User password'),
  'redirect_uri?': type('string').describe('Redirect URI'),
  'user_name?': type('string').describe('User name'),
})

export type PasswordSchema = typeof PasswordSchema.infer

export const PlaylistsSchema = type({
  'collection?': type(PlaylistSchema).array(),
  'next_href?': 'string',
})

export type PlaylistsSchema = typeof PlaylistsSchema.infer

export const PlaylistsArraySchema = type(PlaylistSchema).array()

export type PlaylistsArraySchema = typeof PlaylistsArraySchema.infer

export const RefreshTokenSchema = type({
  'client_id?': type('string').describe('Client ID'),
  'client_secret?': type('string').describe('Client secret'),
  'grant_type?': "'refresh_token'",
  'redirect_uri?': type('string').describe('Redirect URI'),
  'refresh_token?': type('string').describe('Refresh token'),
})

export type RefreshTokenSchema = typeof RefreshTokenSchema.infer

export const StreamsSchema = type({
  'hls_mp3_128_url?': 'string',
  'hls_opus_64_url?': 'string',
  'http_mp3_128_url?': 'string',
  'preview_mp3_128_url?': 'string',
})

export type StreamsSchema = typeof StreamsSchema.infer

export const TooManyRequestsSchema = type(ErrorSchema).and(type({ 'spam_warning_urn?': 'string' }))

export type TooManyRequestsSchema = typeof TooManyRequestsSchema.infer

export const TrackDataRequestSchema = type({
  'track[artwork_data]?': 'File',
  'track[asset_data]?': 'File',
  'track[commentable]?': 'boolean',
  'track[description]?': 'string',
  'track[downloadable]?': 'boolean',
  'track[embeddable_by]?': type("'all' | 'me' | 'none'").describe(
    'who can embed this track "all", "me", or "none"',
  ),
  'track[genre]?': 'string',
  'track[isrc]?': 'string',
  'track[label_name]?': 'string',
  'track[license]?': type(
    "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
  ).describe(
    'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
  ),
  'track[permalink]?': 'string',
  'track[purchase_url]?': 'string',
  'track[release]?': 'string',
  'track[release_date]?': type('string').describe(
    'string, formatted as yyyy-mm-dd, representing release date',
  ),
  'track[sharing]?': "'public' | 'private'",
  'track[streamable]?': 'boolean',
  'track[tag_list]?': type('string').describe(
    'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
  ),
  'track[title]?': 'string',
})

export type TrackDataRequestSchema = typeof TrackDataRequestSchema.infer

export const TrackMetadataRequestSchema = type({
  'track?': type({
    'commentable?': 'boolean',
    'description?': 'string',
    'downloadable?': 'boolean',
    'embeddable_by?': type("'all' | 'me' | 'none'").describe(
      'who can embed this track "all", "me", or "none"',
    ),
    'genre?': 'string',
    'isrc?': 'string',
    'label_name?': 'string',
    'license?': type(
      "'no-rights-reserved' | 'all-rights-reserved' | 'cc-by' | 'cc-by-nc' | 'cc-by-nd' | 'cc-by-sa' | 'cc-by-nc-nd' | 'cc-by-nc-sa'",
    ).describe(
      'Possible values: no-rights-reserved, all-rights-reserved, cc-by, cc-by-nc, cc-by-nd, cc-by-sa, cc-by-nc-nd, cc-by-nc-sa',
    ),
    'permalink?': 'string',
    'purchase_url?': 'string',
    'release?': 'string',
    'release_date?': type('string').describe(
      'string, formatted as yyyy-mm-dd, representing release date',
    ),
    'sharing?': "'public' | 'private'",
    'streamable?': 'boolean',
    'tag_list?': type('string').describe(
      'The tag_list property contains a list of tags separated by spaces. Multiword tags are quoted in double quotes. We also support machine tags that follow the pattern NAMESPACE:KEY=VALUE. For example: geo:lat=43.555 camel:size=medium “machine:tag=with space” Machine tags are not revealed to the user on the track pages.',
    ),
    'title?': 'string',
  }),
})

export type TrackMetadataRequestSchema = typeof TrackMetadataRequestSchema.infer

export const TracksSchema = type({
  'collection?': type(TrackSchema).array(),
  'next_href?': 'string',
})

export type TracksSchema = typeof TracksSchema.infer

export const TracksListSchema = type(TrackSchema).array()

export type TracksListSchema = typeof TracksListSchema.infer

export const UserSchema = type({
  'avatar_url?': type('string').describe('URL to a JPEG image'),
  'city?': type('string').describe('city'),
  'country?': type('string').describe('country'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('profile creation datetime'),
  'description?': type('string').describe('description'),
  'discogs_name?': type('string').describe('discogs name'),
  'first_name?': type('string').describe('first name'),
  'followers_count?': type('number.integer').describe('number of followers'),
  'followings_count?': type('number.integer').describe('number of followed users'),
  'full_name?': type('string').describe('first and last name'),
  'id?': type('number.integer').describe('unique identifier'),
  'kind?': type('string').describe('kind of resource'),
  'last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('last modified datetime'),
  'last_name?': type('string').describe('last name'),
  'myspace_name?': type('string').describe('myspace name'),
  'permalink?': type('string').describe('permalink of the resource'),
  'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
  'plan?': type('string').describe('subscription plan of the user'),
  'playlist_count?': type('number.integer').describe('number of public playlists'),
  'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
  'reposts_count?': type('number.integer').describe('number of reposts from user'),
  'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
  'track_count?': type('number.integer').describe('number of public tracks'),
  'uri?': type('string').describe('API resource URL'),
  'username?': type('string').describe('username'),
  'website?': type('string').describe('a URL to the website'),
  'website_title?': type('string').describe('a custom title for the website'),
}).describe('SoundCloud User object')

export type UserSchema = typeof UserSchema.infer

export const UsersSchema = type({ 'collection?': type(UserSchema).array(), 'next_href?': 'string' })

export type UsersSchema = typeof UsersSchema.infer

export const UsersListSchema = type(
  type({
    'avatar_url?': type('string').describe('URL to a JPEG image'),
    'city?': type('string').describe('city'),
    'country?': type('string').describe('country'),
    'description?': type('string').describe('description'),
    'discogs_name?': type('string').describe('discogs name'),
    'first_name?': type('string').describe('first name'),
    'followers_count?': type('number.integer').describe('number of followers'),
    'followings_count?': type('number.integer').describe('number of followed users'),
    'full_name?': type('string').describe('first and last name'),
    'id?': type('number.integer').describe('unique identifier'),
    'kind?': type('string').describe('kind of resource'),
    'last_modified?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('last modified datetime'),
    'last_name?': type('string').describe('last name'),
    'myspace_name?': type('string').describe('myspace name'),
    'permalink?': type('string').describe('permalink of the resource'),
    'permalink_url?': type('string').describe('URL to the SoundCloud.com page'),
    'plan?': type('string').describe('subscription plan of the user'),
    'playlist_count?': type('number.integer').describe('number of public playlists'),
    'public_favorites_count?': type('number.integer').describe('number of favorited public tracks'),
    'reposts_count?': type('number.integer').describe('number of reposts from user'),
    'subscriptions?': type('unknown').describe('a list subscriptions associated with the user'),
    'track_count?': type('number.integer').describe('number of public tracks'),
    'uri?': type('string').describe('API resource URL'),
    'username?': type('string').describe('username'),
    'website?': type('string').describe('a URL to the website'),
    'website_title?': type('string').describe('a custom title for the website'),
  }).describe('SoundCloud User object'),
).array()

export type UsersListSchema = typeof UsersListSchema.infer

export const WebProfilesSchema = type(
  type({
    'created_at?': type('string').describe('Timestamp of when the link was added to the profile.'),
    'id?': type('number.integer').describe('Id'),
    'kind?': type('string').describe('Kind'),
    'service?': type('string').describe('Service or platform'),
    'title?': type('string').describe("Link's title"),
    'url?': type('string').describe('URL of the external link'),
    'username?': type('string').describe('Username extracted from the external link'),
  }),
)
  .array()
  .describe("User's links added to their profile")

export type WebProfilesSchema = typeof WebProfilesSchema.infer
