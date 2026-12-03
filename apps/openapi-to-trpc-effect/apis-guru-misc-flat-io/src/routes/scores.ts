import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(ScoreCreationSchema))
    .output(Schema.toStandardSchemaV1(ScoreDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, sharingKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          arranger: Schema.optionalKey(
            Schema.String.annotate({ description: 'The arranger of the score' }),
          ),
          composer: Schema.optionalKey(
            Schema.String.annotate({ description: 'The composer of the score' }),
          ),
          creationType: Schema.optionalKey(ScoreCreationTypeSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({ description: 'Description of the creation' }),
          ),
          license: Schema.optionalKey(ScoreLicenseSchema),
          licenseText: Schema.optionalKey(
            Schema.String.annotate({ description: 'The rights info written on the score' }),
          ),
          lyricist: Schema.optionalKey(
            Schema.String.annotate({ description: 'The lyricist of the score' }),
          ),
          privacy: Schema.optionalKey(ScorePrivacySchema),
          sharingKey: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-f0-9]{128}$/)).annotate({
              description:
                'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
            }),
          ),
          subtitle: Schema.optionalKey(
            Schema.String.annotate({ description: 'The subtitle of the score' }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'Tags describing the score' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the score' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          now: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaborators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, sharingKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceCollaboratorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreCollaborators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          aclAdmin: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
            },
          ),
          aclRead: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
          }),
          aclWrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: '`True` if the related user can modify the score.\n' },
          ),
          group: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique identifier of a Flat group' }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({ description: 'The unique identifier of a Flat user' }),
          ),
          userEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fill this field to invite an individual user by email.\n',
            }),
          ),
          userToken: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token received in an invitation to join the score.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollaboratorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaboratorsCollaborator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          collaborator: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollaboratorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCollaboratorsCollaborator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, collaborator: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['document', 'inline'])),
          sort: Schema.optionalKey(Schema.Literal('date')),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreCommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          comment: Schema.String.annotate({
            description:
              'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
          }),
          context: Schema.optionalKey(ScoreCommentContextSchema),
          mentions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of user identifiers mentioned in this comment',
            }),
          ),
          rawComment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          comment: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          context: Schema.optionalKey(ScoreCommentContextSchema),
          rawComment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 10000, {
                expected: 'a string of at most 10000 characters',
              }),
            ).annotate({
              description:
                'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
            }),
          ),
          revision: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          comment: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsCommentResolved: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          comment: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsCommentResolved: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          comment: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreFork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          collection: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('root')),
          ).annotate({
            description:
              'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ score: Schema.String, sharingKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreRevisionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          autosave: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Must be set to `true` if the revision was created automatically.\n',
            }),
          ),
          data: Schema.String.annotate({
            description:
              'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
            jsonSchemaExamples: ['<score-partwise version="3.0"></score-partwise>'],
          }),
          dataEncoding: Schema.optionalKey(
            Schema.Literal('base64').annotate({
              description:
                'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description associated to the revision' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreRevisionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevision: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          revision: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreRevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevisionFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          revision: Schema.String,
          format: Schema.Literals([
            'json',
            'mxl',
            'xml',
            'mp3',
            'wav',
            'midi',
            'thumbnail.png',
            'synchronizationPoints',
          ]),
          sharingKey: Schema.optionalKey(Schema.String),
          parts: Schema.optionalKey(Schema.String),
          onlyCached: Schema.optionalKey(Schema.Boolean),
          url: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreSubmissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
          assignment: Schema.optionalKey(Schema.String),
          listAutoTrack: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScoreTrackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the track should be used as default audio source',
            }),
          ),
          state: Schema.optionalKey(ScoreTrackStateSchema),
          synchronizationPoints: Schema.optionalKey(Schema.Array(ScoreTrackPointSchema)),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the track' })),
          url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the track' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreTrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracksTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          track: Schema.String,
          sharingKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreTracksTrack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          score: Schema.String,
          track: Schema.String,
          default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'True if the track should be used as default audio source',
            }),
          ),
          state: Schema.optionalKey(ScoreTrackStateSchema),
          synchronizationPoints: Schema.optionalKey(Schema.Array(ScoreTrackPointSchema)),
          title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the track' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScoreTrackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreTracksTrack: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String, track: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreUntrash: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ score: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
