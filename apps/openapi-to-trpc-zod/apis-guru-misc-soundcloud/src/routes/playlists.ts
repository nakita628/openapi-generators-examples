import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        q: z.string(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([PlaylistsSchema, PlaylistsArraySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(CreateUpdatePlaylistRequestSchema)
    .output(
      z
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
          kind: z
            .string()
            .meta({ description: 'Type of Soundcloud object (playlist).' })
            .exactOptional(),
          label_id: z.int().meta({ description: 'Label user identifier.' }).exactOptional(),
          label_name: z.string().meta({ description: 'Label name.' }).exactOptional(),
          last_modified: z
            .string()
            .meta({ description: 'Last modified timestamp.' })
            .exactOptional(),
          license: z.string().meta({ description: 'License.' }).exactOptional(),
          permalink: z.string().meta({ description: 'Playlist permalink.' }).exactOptional(),
          permalink_url: z
            .string()
            .meta({ description: 'Playlist permalink URL.' })
            .exactOptional(),
          playlist_type: z.string().meta({ description: 'Type of playlist.' }).exactOptional(),
          purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
          purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
          release: z.string().meta({ description: 'Release.' }).exactOptional(),
          release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
          release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
          release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
          sharing: z
            .string()
            .meta({ description: 'Type of sharing (private/public).' })
            .exactOptional(),
          streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
          tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
          title: z.string().meta({ description: 'Playlist title.' }).exactOptional(),
          track_count: z.int().meta({ description: 'Count of tracks.' }).exactOptional(),
          tracks: z
            .array(
              z
                .object({
                  artwork_url: z
                    .string()
                    .meta({ description: 'URL to a JPEG image.' })
                    .exactOptional(),
                  bpm: z.int().meta({ description: 'Tempo.' }).exactOptional(),
                  comment_count: z
                    .int()
                    .meta({ description: 'Number of comments.' })
                    .exactOptional(),
                  commentable: z.boolean().meta({ description: 'Is commentable.' }).exactOptional(),
                  created_at: z
                    .string()
                    .meta({ description: 'Created timestamp.' })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Track description.' })
                    .exactOptional(),
                  download_count: z
                    .int()
                    .meta({ description: 'NUmber of downloads.' })
                    .exactOptional(),
                  downloadable: z
                    .string()
                    .meta({ description: 'Is downloadable.' })
                    .exactOptional(),
                  duration: z.int().meta({ description: 'Track duration.' }).exactOptional(),
                  embeddable_by: z
                    .string()
                    .meta({ description: 'Embeddable by.', deprecated: true })
                    .exactOptional(),
                  favoritings_count: z
                    .int()
                    .meta({ description: 'Number of favoritings.' })
                    .exactOptional(),
                  genre: z.string().meta({ description: 'Genre' }).exactOptional(),
                  id: z.int().meta({ description: 'Track identifier.' }).exactOptional(),
                  isrc: z.string().meta({ description: 'ISRC code.' }).exactOptional(),
                  key_signature: z.string().meta({ description: 'Key signature.' }).exactOptional(),
                  kind: z.string().meta({ description: 'Type of object (track).' }).exactOptional(),
                  label_name: z.string().meta({ description: 'Label user name.' }).exactOptional(),
                  license: z.string().meta({ description: 'License' }).exactOptional(),
                  permalink_url: z.string().meta({ description: 'Permalink URL.' }).exactOptional(),
                  playback_count: z.int().meta({ description: 'Number of plays.' }).exactOptional(),
                  purchase_title: z
                    .string()
                    .meta({ description: 'Purchase title.' })
                    .exactOptional(),
                  purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
                  release: z.string().meta({ description: 'Release.' }).exactOptional(),
                  release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
                  release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
                  release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
                  sharing: z
                    .string()
                    .meta({ description: 'Type of sharing (public/private).' })
                    .exactOptional(),
                  stream_url: z.string().meta({ description: 'URL to stream.' }).exactOptional(),
                  streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
                  tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
                  title: z.string().meta({ description: 'Track title.' }).exactOptional(),
                  uri: z.string().meta({ description: 'Track URI.' }).exactOptional(),
                  user: MetaUserSchema.meta({
                    description: 'User who uploaded a track',
                  }).exactOptional(),
                  user_favorite: z
                    .boolean()
                    .meta({ description: "Is user's favourite." })
                    .exactOptional(),
                  user_playback_count: z
                    .int()
                    .meta({ description: 'Number of plays by a user.' })
                    .exactOptional(),
                  waveform_url: z.string().meta({ description: 'Waveform URL.' }).exactOptional(),
                })
                .meta({ description: 'Soundcloud Track object.' }),
            )
            .meta({ description: 'List of tracks.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Playlist type.' }).exactOptional(),
          uri: z.string().meta({ description: 'Playlist URI.' }).exactOptional(),
          user: MetaUserSchema.exactOptional(),
          user_id: z.int().meta({ description: 'User identifier.' }).exactOptional(),
        })
        .meta({ description: 'Soundcloud Playlist Object' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(
      z.object({
        playlist_id: z.int(),
        secret_token: z.string().exactOptional(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
      }),
    )
    .output(PlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlaylistsPlaylistId: t.procedure
    .input(
      z.object({
        playlist_id: z.int(),
        playlist: z
          .object({
            description: z
              .string()
              .meta({ description: 'Description of the playlist' })
              .exactOptional(),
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
      }),
    )
    .output(
      z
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
          kind: z
            .string()
            .meta({ description: 'Type of Soundcloud object (playlist).' })
            .exactOptional(),
          label_id: z.int().meta({ description: 'Label user identifier.' }).exactOptional(),
          label_name: z.string().meta({ description: 'Label name.' }).exactOptional(),
          last_modified: z
            .string()
            .meta({ description: 'Last modified timestamp.' })
            .exactOptional(),
          license: z.string().meta({ description: 'License.' }).exactOptional(),
          permalink: z.string().meta({ description: 'Playlist permalink.' }).exactOptional(),
          permalink_url: z
            .string()
            .meta({ description: 'Playlist permalink URL.' })
            .exactOptional(),
          playlist_type: z.string().meta({ description: 'Type of playlist.' }).exactOptional(),
          purchase_title: z.string().meta({ description: 'Purchase title.' }).exactOptional(),
          purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
          release: z.string().meta({ description: 'Release.' }).exactOptional(),
          release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
          release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
          release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
          sharing: z
            .string()
            .meta({ description: 'Type of sharing (private/public).' })
            .exactOptional(),
          streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
          tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
          title: z.string().meta({ description: 'Playlist title.' }).exactOptional(),
          track_count: z.int().meta({ description: 'Count of tracks.' }).exactOptional(),
          tracks: z
            .array(
              z
                .object({
                  artwork_url: z
                    .string()
                    .meta({ description: 'URL to a JPEG image.' })
                    .exactOptional(),
                  bpm: z.int().meta({ description: 'Tempo.' }).exactOptional(),
                  comment_count: z
                    .int()
                    .meta({ description: 'Number of comments.' })
                    .exactOptional(),
                  commentable: z.boolean().meta({ description: 'Is commentable.' }).exactOptional(),
                  created_at: z
                    .string()
                    .meta({ description: 'Created timestamp.' })
                    .exactOptional(),
                  description: z
                    .string()
                    .meta({ description: 'Track description.' })
                    .exactOptional(),
                  download_count: z
                    .int()
                    .meta({ description: 'NUmber of downloads.' })
                    .exactOptional(),
                  downloadable: z
                    .string()
                    .meta({ description: 'Is downloadable.' })
                    .exactOptional(),
                  duration: z.int().meta({ description: 'Track duration.' }).exactOptional(),
                  embeddable_by: z
                    .string()
                    .meta({ description: 'Embeddable by.', deprecated: true })
                    .exactOptional(),
                  favoritings_count: z
                    .int()
                    .meta({ description: 'Number of favoritings.' })
                    .exactOptional(),
                  genre: z.string().meta({ description: 'Genre' }).exactOptional(),
                  id: z.int().meta({ description: 'Track identifier.' }).exactOptional(),
                  isrc: z.string().meta({ description: 'ISRC code.' }).exactOptional(),
                  key_signature: z.string().meta({ description: 'Key signature.' }).exactOptional(),
                  kind: z.string().meta({ description: 'Type of object (track).' }).exactOptional(),
                  label_name: z.string().meta({ description: 'Label user name.' }).exactOptional(),
                  license: z.string().meta({ description: 'License' }).exactOptional(),
                  permalink_url: z.string().meta({ description: 'Permalink URL.' }).exactOptional(),
                  playback_count: z.int().meta({ description: 'Number of plays.' }).exactOptional(),
                  purchase_title: z
                    .string()
                    .meta({ description: 'Purchase title.' })
                    .exactOptional(),
                  purchase_url: z.string().meta({ description: 'Purchase URL.' }).exactOptional(),
                  release: z.string().meta({ description: 'Release.' }).exactOptional(),
                  release_day: z.int().meta({ description: 'Day of release.' }).exactOptional(),
                  release_month: z.int().meta({ description: 'Month of release.' }).exactOptional(),
                  release_year: z.int().meta({ description: 'Year of release.' }).exactOptional(),
                  sharing: z
                    .string()
                    .meta({ description: 'Type of sharing (public/private).' })
                    .exactOptional(),
                  stream_url: z.string().meta({ description: 'URL to stream.' }).exactOptional(),
                  streamable: z.boolean().meta({ description: 'Is streamable.' }).exactOptional(),
                  tag_list: z.string().meta({ description: 'Tags.' }).exactOptional(),
                  title: z.string().meta({ description: 'Track title.' }).exactOptional(),
                  uri: z.string().meta({ description: 'Track URI.' }).exactOptional(),
                  user: MetaUserSchema.meta({
                    description: 'User who uploaded a track',
                  }).exactOptional(),
                  user_favorite: z
                    .boolean()
                    .meta({ description: "Is user's favourite." })
                    .exactOptional(),
                  user_playback_count: z
                    .int()
                    .meta({ description: 'Number of plays by a user.' })
                    .exactOptional(),
                  waveform_url: z.string().meta({ description: 'Waveform URL.' }).exactOptional(),
                })
                .meta({ description: 'Soundcloud Track object.' }),
            )
            .meta({ description: 'List of tracks.' })
            .exactOptional(),
          type: z.string().meta({ description: 'Playlist type.' }).exactOptional(),
          uri: z.string().meta({ description: 'Playlist URI.' }).exactOptional(),
          user: MetaUserSchema.exactOptional(),
          user_id: z.int().meta({ description: 'User identifier.' }).exactOptional(),
        })
        .meta({ description: 'Soundcloud Playlist Object' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistId: t.procedure.input(z.object({ playlist_id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPlaylistsPlaylistIdReposters: t.procedure
    .input(
      z.object({
        playlist_id: z.int(),
        limit: z.int().min(1).max(200).default(50).exactOptional(),
      }),
    )
    .output(MetaUsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdTracks: t.procedure
    .input(
      z.object({
        playlist_id: z.int(),
        secret_token: z.string().exactOptional(),
        access: z.array(z.enum(['playable', 'preview', 'blocked'])).exactOptional(),
        linked_partitioning: z.boolean().exactOptional(),
      }),
    )
    .output(z.xor([TracksSchema, TracksListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
