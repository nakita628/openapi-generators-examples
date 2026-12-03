import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([PlaylistsSchema, PlaylistsArraySchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(Schema.toStandardSchemaV1(CreateUpdatePlaylistRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artwork_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to a JPEG image.' }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({ description: 'Created timestamp.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist description.' }),
          ),
          downloadable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'is downloadable.' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist duration.' }),
          ),
          ean: Schema.optionalKey(
            Schema.String.annotate({ description: 'European Article Number.' }),
          ),
          embeddable_by: Schema.optionalKey(
            Schema.String.annotate({ description: 'Embeddable by.' }),
          ),
          genre: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist genre.' })),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist identifier.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of Soundcloud object (playlist).' }),
          ),
          label_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Label user identifier.' }),
          ),
          label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
          last_modified: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last modified timestamp.' }),
          ),
          license: Schema.optionalKey(Schema.String.annotate({ description: 'License.' })),
          permalink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist permalink.' }),
          ),
          permalink_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist permalink URL.' }),
          ),
          playlist_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of playlist.' }),
          ),
          purchase_title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Purchase title.' }),
          ),
          purchase_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Purchase URL.' }),
          ),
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
          streamable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is streamable.' }),
          ),
          tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist title.' })),
          track_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of tracks.' }),
          ),
          tracks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                artwork_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL to a JPEG image.' }),
                ),
                bpm: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Tempo.' }),
                ),
                comment_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of comments.',
                  }),
                ),
                commentable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Is commentable.' }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Created timestamp.' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Track description.' }),
                ),
                download_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'NUmber of downloads.',
                  }),
                ),
                downloadable: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Is downloadable.' }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Track duration.' }),
                ),
                embeddable_by: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Embeddable by.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                favoritings_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of favoritings.',
                  }),
                ),
                genre: Schema.optionalKey(Schema.String.annotate({ description: 'Genre' })),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Track identifier.',
                  }),
                ),
                isrc: Schema.optionalKey(Schema.String.annotate({ description: 'ISRC code.' })),
                key_signature: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Key signature.' }),
                ),
                kind: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of object (track).' }),
                ),
                label_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Label user name.' }),
                ),
                license: Schema.optionalKey(Schema.String.annotate({ description: 'License' })),
                permalink_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Permalink URL.' }),
                ),
                playback_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays.' }),
                ),
                purchase_title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Purchase title.' }),
                ),
                purchase_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Purchase URL.' }),
                ),
                release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
                release_day: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
                ),
                release_month: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Month of release.',
                  }),
                ),
                release_year: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
                ),
                sharing: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of sharing (public/private).' }),
                ),
                stream_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL to stream.' }),
                ),
                streamable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Is streamable.' }),
                ),
                tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
                title: Schema.optionalKey(Schema.String.annotate({ description: 'Track title.' })),
                uri: Schema.optionalKey(Schema.String.annotate({ description: 'Track URI.' })),
                user: Schema.optionalKey(
                  MetaUserSchema.annotate({ description: 'User who uploaded a track' }),
                ),
                user_favorite: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "Is user's favourite." }),
                ),
                user_playback_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of plays by a user.',
                  }),
                ),
                waveform_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Waveform URL.' }),
                ),
              }).annotate({ description: 'Soundcloud Track object.' }),
            ).annotate({ description: 'List of tracks.' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist type.' })),
          uri: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist URI.' })),
          user: Schema.optionalKey(MetaUserSchema),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier.' }),
          ),
        }).annotate({ description: 'Soundcloud Playlist Object' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlist_id: Schema.Number.check(Schema.isInt()),
          secret_token: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PlaylistSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlist_id: Schema.Number.check(Schema.isInt()),
          playlist: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'Description of the playlist' }),
              ),
              sharing: Schema.optionalKey(
                Schema.Literals(['public', 'private']).annotate({
                  description: 'public or private',
                }),
              ),
              title: Schema.optionalKey(
                Schema.String.annotate({ description: 'Title of the playlist' }),
              ),
              tracks: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'SoundCloud track id' }),
                  }),
                ).annotate({ description: 'List of tracks to add to playlist' }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artwork_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to a JPEG image.' }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({ description: 'Created timestamp.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist description.' }),
          ),
          downloadable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'is downloadable.' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist duration.' }),
          ),
          ean: Schema.optionalKey(
            Schema.String.annotate({ description: 'European Article Number.' }),
          ),
          embeddable_by: Schema.optionalKey(
            Schema.String.annotate({ description: 'Embeddable by.' }),
          ),
          genre: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist genre.' })),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Playlist identifier.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of Soundcloud object (playlist).' }),
          ),
          label_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Label user identifier.' }),
          ),
          label_name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
          last_modified: Schema.optionalKey(
            Schema.String.annotate({ description: 'Last modified timestamp.' }),
          ),
          license: Schema.optionalKey(Schema.String.annotate({ description: 'License.' })),
          permalink: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist permalink.' }),
          ),
          permalink_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Playlist permalink URL.' }),
          ),
          playlist_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of playlist.' }),
          ),
          purchase_title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Purchase title.' }),
          ),
          purchase_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Purchase URL.' }),
          ),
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
          streamable: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is streamable.' }),
          ),
          tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist title.' })),
          track_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of tracks.' }),
          ),
          tracks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                artwork_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL to a JPEG image.' }),
                ),
                bpm: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Tempo.' }),
                ),
                comment_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of comments.',
                  }),
                ),
                commentable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Is commentable.' }),
                ),
                created_at: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Created timestamp.' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Track description.' }),
                ),
                download_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'NUmber of downloads.',
                  }),
                ),
                downloadable: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Is downloadable.' }),
                ),
                duration: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Track duration.' }),
                ),
                embeddable_by: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Embeddable by.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                favoritings_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of favoritings.',
                  }),
                ),
                genre: Schema.optionalKey(Schema.String.annotate({ description: 'Genre' })),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Track identifier.',
                  }),
                ),
                isrc: Schema.optionalKey(Schema.String.annotate({ description: 'ISRC code.' })),
                key_signature: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Key signature.' }),
                ),
                kind: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of object (track).' }),
                ),
                label_name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Label user name.' }),
                ),
                license: Schema.optionalKey(Schema.String.annotate({ description: 'License' })),
                permalink_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Permalink URL.' }),
                ),
                playback_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of plays.' }),
                ),
                purchase_title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Purchase title.' }),
                ),
                purchase_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Purchase URL.' }),
                ),
                release: Schema.optionalKey(Schema.String.annotate({ description: 'Release.' })),
                release_day: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Day of release.' }),
                ),
                release_month: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Month of release.',
                  }),
                ),
                release_year: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ description: 'Year of release.' }),
                ),
                sharing: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Type of sharing (public/private).' }),
                ),
                stream_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL to stream.' }),
                ),
                streamable: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Is streamable.' }),
                ),
                tag_list: Schema.optionalKey(Schema.String.annotate({ description: 'Tags.' })),
                title: Schema.optionalKey(Schema.String.annotate({ description: 'Track title.' })),
                uri: Schema.optionalKey(Schema.String.annotate({ description: 'Track URI.' })),
                user: Schema.optionalKey(
                  MetaUserSchema.annotate({ description: 'User who uploaded a track' }),
                ),
                user_favorite: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: "Is user's favourite." }),
                ),
                user_playback_count: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of plays by a user.',
                  }),
                ),
                waveform_url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Waveform URL.' }),
                ),
              }).annotate({ description: 'Soundcloud Track object.' }),
            ).annotate({ description: 'List of tracks.' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist type.' })),
          uri: Schema.optionalKey(Schema.String.annotate({ description: 'Playlist URI.' })),
          user: Schema.optionalKey(MetaUserSchema),
          user_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier.' }),
          ),
        }).annotate({ description: 'Soundcloud Playlist Object' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ playlist_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdReposters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlist_id: Schema.Number.check(Schema.isInt()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(200),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetaUsersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playlist_id: Schema.Number.check(Schema.isInt()),
          secret_token: Schema.optionalKey(Schema.String),
          access: Schema.optionalKey(
            Schema.Array(Schema.Literals(['playable', 'preview', 'blocked'])),
          ),
          linked_partitioning: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([TracksSchema, TracksListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
