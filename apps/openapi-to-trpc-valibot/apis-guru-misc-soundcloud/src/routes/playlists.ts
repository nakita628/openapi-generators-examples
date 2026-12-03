import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateUpdatePlaylistRequestSchema,
  MetaUserSchema,
  MetaUsersSchema,
  PlaylistSchema,
  PlaylistsArraySchema,
  PlaylistsSchema,
  TracksListSchema,
  TracksSchema,
} from '../components'

const t = initTRPC.create()

export const playlistsRouter = t.router({
  getPlaylists: t.procedure
    .input(
      v.object({
        q: v.string(),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([PlaylistsSchema, PlaylistsArraySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(CreateUpdatePlaylistRequestSchema)
    .output(
      v.pipe(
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
            label_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Label user identifier.'),
            ),
            label_name: v.pipe(v.string(), v.description('Label name.')),
            last_modified: v.pipe(v.string(), v.description('Last modified timestamp.')),
            license: v.pipe(v.string(), v.description('License.')),
            permalink: v.pipe(v.string(), v.description('Playlist permalink.')),
            permalink_url: v.pipe(v.string(), v.description('Playlist permalink URL.')),
            playlist_type: v.pipe(v.string(), v.description('Type of playlist.')),
            purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
            purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
            release: v.pipe(v.string(), v.description('Release.')),
            release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
            release_month: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Month of release.'),
            ),
            release_year: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Year of release.'),
            ),
            sharing: v.pipe(v.string(), v.description('Type of sharing (private/public).')),
            streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
            tag_list: v.pipe(v.string(), v.description('Tags.')),
            title: v.pipe(v.string(), v.description('Playlist title.')),
            track_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of tracks.')),
            tracks: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
                      bpm: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tempo.')),
                      comment_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of comments.'),
                      ),
                      commentable: v.pipe(v.boolean(), v.description('Is commentable.')),
                      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
                      description: v.pipe(v.string(), v.description('Track description.')),
                      download_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('NUmber of downloads.'),
                      ),
                      downloadable: v.pipe(v.string(), v.description('Is downloadable.')),
                      duration: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track duration.'),
                      ),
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
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track identifier.'),
                      ),
                      isrc: v.pipe(v.string(), v.description('ISRC code.')),
                      key_signature: v.pipe(v.string(), v.description('Key signature.')),
                      kind: v.pipe(v.string(), v.description('Type of object (track).')),
                      label_name: v.pipe(v.string(), v.description('Label user name.')),
                      license: v.pipe(v.string(), v.description('License')),
                      permalink_url: v.pipe(v.string(), v.description('Permalink URL.')),
                      playback_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of plays.'),
                      ),
                      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
                      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
                      release: v.pipe(v.string(), v.description('Release.')),
                      release_day: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day of release.'),
                      ),
                      release_month: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Month of release.'),
                      ),
                      release_year: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Year of release.'),
                      ),
                      sharing: v.pipe(
                        v.string(),
                        v.description('Type of sharing (public/private).'),
                      ),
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
                ),
              ),
              v.description('List of tracks.'),
            ),
            type: v.pipe(v.string(), v.description('Playlist type.')),
            uri: v.pipe(v.string(), v.description('Playlist URI.')),
            user: MetaUserSchema,
            user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier.')),
          }),
        ),
        v.description('Soundcloud Playlist Object'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(
      v.object({
        playlist_id: v.pipe(v.number(), v.integer()),
        secret_token: v.optional(v.string()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
      }),
    )
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlaylistsPlaylistId: t.procedure
    .input(
      v.object({
        playlist_id: v.pipe(v.number(), v.integer()),
        playlist: v.optional(
          v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Description of the playlist')),
              sharing: v.pipe(
                v.picklist(['public', 'private']),
                v.description('public or private'),
              ),
              title: v.pipe(v.string(), v.description('Title of the playlist')),
              tracks: v.pipe(
                v.array(v.object({ id: v.pipe(v.string(), v.description('SoundCloud track id')) })),
                v.description('List of tracks to add to playlist'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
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
            label_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Label user identifier.'),
            ),
            label_name: v.pipe(v.string(), v.description('Label name.')),
            last_modified: v.pipe(v.string(), v.description('Last modified timestamp.')),
            license: v.pipe(v.string(), v.description('License.')),
            permalink: v.pipe(v.string(), v.description('Playlist permalink.')),
            permalink_url: v.pipe(v.string(), v.description('Playlist permalink URL.')),
            playlist_type: v.pipe(v.string(), v.description('Type of playlist.')),
            purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
            purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
            release: v.pipe(v.string(), v.description('Release.')),
            release_day: v.pipe(v.pipe(v.number(), v.integer()), v.description('Day of release.')),
            release_month: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Month of release.'),
            ),
            release_year: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Year of release.'),
            ),
            sharing: v.pipe(v.string(), v.description('Type of sharing (private/public).')),
            streamable: v.pipe(v.boolean(), v.description('Is streamable.')),
            tag_list: v.pipe(v.string(), v.description('Tags.')),
            title: v.pipe(v.string(), v.description('Playlist title.')),
            track_count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Count of tracks.')),
            tracks: v.pipe(
              v.array(
                v.pipe(
                  v.partial(
                    v.object({
                      artwork_url: v.pipe(v.string(), v.description('URL to a JPEG image.')),
                      bpm: v.pipe(v.pipe(v.number(), v.integer()), v.description('Tempo.')),
                      comment_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of comments.'),
                      ),
                      commentable: v.pipe(v.boolean(), v.description('Is commentable.')),
                      created_at: v.pipe(v.string(), v.description('Created timestamp.')),
                      description: v.pipe(v.string(), v.description('Track description.')),
                      download_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('NUmber of downloads.'),
                      ),
                      downloadable: v.pipe(v.string(), v.description('Is downloadable.')),
                      duration: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track duration.'),
                      ),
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
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Track identifier.'),
                      ),
                      isrc: v.pipe(v.string(), v.description('ISRC code.')),
                      key_signature: v.pipe(v.string(), v.description('Key signature.')),
                      kind: v.pipe(v.string(), v.description('Type of object (track).')),
                      label_name: v.pipe(v.string(), v.description('Label user name.')),
                      license: v.pipe(v.string(), v.description('License')),
                      permalink_url: v.pipe(v.string(), v.description('Permalink URL.')),
                      playback_count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of plays.'),
                      ),
                      purchase_title: v.pipe(v.string(), v.description('Purchase title.')),
                      purchase_url: v.pipe(v.string(), v.description('Purchase URL.')),
                      release: v.pipe(v.string(), v.description('Release.')),
                      release_day: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Day of release.'),
                      ),
                      release_month: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Month of release.'),
                      ),
                      release_year: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Year of release.'),
                      ),
                      sharing: v.pipe(
                        v.string(),
                        v.description('Type of sharing (public/private).'),
                      ),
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
                ),
              ),
              v.description('List of tracks.'),
            ),
            type: v.pipe(v.string(), v.description('Playlist type.')),
            uri: v.pipe(v.string(), v.description('Playlist URI.')),
            user: MetaUserSchema,
            user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User identifier.')),
          }),
        ),
        v.description('Soundcloud Playlist Object'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistId: t.procedure
    .input(v.object({ playlist_id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdReposters: t.procedure
    .input(
      v.object({
        playlist_id: v.pipe(v.number(), v.integer()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 50),
      }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdTracks: t.procedure
    .input(
      v.object({
        playlist_id: v.pipe(v.number(), v.integer()),
        secret_token: v.optional(v.string()),
        access: v.optional(v.array(v.picklist(['playable', 'preview', 'blocked']))),
        linked_partitioning: v.optional(v.boolean()),
      }),
    )
    .output(v.union([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
