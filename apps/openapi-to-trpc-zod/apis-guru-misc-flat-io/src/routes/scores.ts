import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssignmentSubmissionSchema,
  ResourceCollaboratorSchema,
  ScoreCommentContextSchema,
  ScoreCommentSchema,
  ScoreCreationSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreLicenseSchema,
  ScorePrivacySchema,
  ScoreRevisionSchema,
  ScoreTrackPointSchema,
  ScoreTrackSchema,
  ScoreTrackStateSchema,
} from '../components'

const t = initTRPC.create()

export const scoresRouter = t.router({
  postScores: t.procedure
    .input(ScoreCreationSchema)
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScore: t.procedure
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(ScoreDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScore: t.procedure
    .input(
      z.object({
        score: z.string(),
        arranger: z.string().meta({ description: 'The arranger of the score' }).exactOptional(),
        composer: z.string().meta({ description: 'The composer of the score' }).exactOptional(),
        creationType: ScoreCreationTypeSchema.exactOptional(),
        description: z
          .string()
          .max(2000)
          .meta({ description: 'Description of the creation' })
          .exactOptional(),
        license: ScoreLicenseSchema.exactOptional(),
        licenseText: z
          .string()
          .meta({ description: 'The rights info written on the score' })
          .exactOptional(),
        lyricist: z.string().meta({ description: 'The lyricist of the score' }).exactOptional(),
        privacy: ScorePrivacySchema.exactOptional(),
        sharingKey: z
          .string()
          .regex(/^[a-f0-9]{128}$/)
          .meta({
            description:
              'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
          })
          .exactOptional(),
        subtitle: z.string().meta({ description: 'The subtitle of the score' }).exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags describing the score' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the score' }).exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScore: t.procedure
    .input(z.object({ score: z.string(), now: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaborators: t.procedure
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(z.array(ResourceCollaboratorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreCollaborators: t.procedure
    .input(
      z.object({
        score: z.string(),
        aclAdmin: z
          .boolean()
          .default(false)
          .meta({
            description:
              '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
          })
          .exactOptional(),
        aclRead: z
          .boolean()
          .default(true)
          .meta({
            description:
              '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
          })
          .exactOptional(),
        aclWrite: z
          .boolean()
          .default(false)
          .meta({ description: '`True` if the related user can modify the score.\n' })
          .exactOptional(),
        group: z
          .string()
          .meta({ description: 'The unique identifier of a Flat group' })
          .exactOptional(),
        user: z
          .string()
          .meta({ description: 'The unique identifier of a Flat user' })
          .exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Fill this field to invite an individual user by email.\n' })
          .exactOptional(),
        userToken: z
          .string()
          .meta({ description: 'Token received in an invitation to join the score.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaboratorsCollaborator: t.procedure
    .input(
      z.object({
        score: z.string(),
        collaborator: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    )
    .output(ResourceCollaboratorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCollaboratorsCollaborator: t.procedure
    .input(z.object({ score: z.string(), collaborator: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreComments: t.procedure
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        type: z.enum(['document', 'inline']).exactOptional(),
        sort: z.literal('date').exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(ScoreCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreComments: t.procedure
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
          }),
        context: ScoreCommentContextSchema.exactOptional(),
        mentions: z
          .array(z.string())
          .meta({ description: 'The list of user identifiers mentioned in this comment' })
          .exactOptional(),
        rawComment: z
          .string()
          .meta({
            description:
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          })
          .exactOptional(),
        replyTo: z
          .string()
          .meta({
            description:
              'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
          })
          .exactOptional(),
        revision: z
          .string()
          .meta({
            description:
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsComment: t.procedure
    .input(
      z.object({
        score: z.string(),
        comment: z.string(),
        sharingKey: z.string().exactOptional(),
        context: ScoreCommentContextSchema.exactOptional(),
        rawComment: z
          .string()
          .min(1)
          .max(10000)
          .meta({
            description:
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          })
          .exactOptional(),
        revision: z
          .string()
          .meta({
            description:
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsComment: t.procedure
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsCommentResolved: t.procedure
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsCommentResolved: t.procedure
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreFork: t.procedure
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        collection: z
          .string()
          .default('root')
          .meta({
            description:
              'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisions: t.procedure
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(z.array(ScoreRevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreRevisions: t.procedure
    .input(
      z.object({
        score: z.string(),
        autosave: z
          .boolean()
          .meta({
            description: 'Must be set to `true` if the revision was created automatically.\n',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description:
              'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
            examples: ['<score-partwise version="3.0"></score-partwise>'],
          }),
        dataEncoding: z
          .literal('base64')
          .meta({
            description:
              'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description associated to the revision' })
          .exactOptional(),
      }),
    )
    .output(ScoreRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevision: t.procedure
    .input(
      z.object({ score: z.string(), revision: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .output(ScoreRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevisionFormat: t.procedure
    .input(
      z.object({
        score: z.string(),
        revision: z.string(),
        format: z.enum([
          'json',
          'mxl',
          'xml',
          'mp3',
          'wav',
          'midi',
          'thumbnail.png',
          'synchronizationPoints',
        ]),
        sharingKey: z.string().exactOptional(),
        parts: z.string().exactOptional(),
        onlyCached: z.boolean().exactOptional(),
        url: z.boolean().exactOptional(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreSubmissions: t.procedure
    .input(z.object({ score: z.string() }))
    .output(z.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracks: t.procedure
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        assignment: z.string().exactOptional(),
        listAutoTrack: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ScoreTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreTracks: t.procedure
    .input(
      z.object({
        score: z.string(),
        default: z
          .boolean()
          .meta({ description: 'True if the track should be used as default audio source' })
          .exactOptional(),
        state: ScoreTrackStateSchema.exactOptional(),
        synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
        title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
        url: z.string().meta({ description: 'The URL of the track' }).exactOptional(),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracksTrack: t.procedure
    .input(
      z.object({ score: z.string(), track: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .output(ScoreTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreTracksTrack: t.procedure
    .input(
      z.object({
        score: z.string(),
        track: z.string(),
        default: z
          .boolean()
          .meta({ description: 'True if the track should be used as default audio source' })
          .exactOptional(),
        state: ScoreTrackStateSchema.exactOptional(),
        synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
        title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreTracksTrack: t.procedure
    .input(z.object({ score: z.string(), track: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreUntrash: t.procedure.input(z.object({ score: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
