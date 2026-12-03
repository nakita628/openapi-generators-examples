import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ score: v.string(), sharingKey: v.optional(v.string()) }))
    .output(ScoreDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScore: t.procedure
    .input(
      v.object({
        score: v.string(),
        arranger: v.optional(v.pipe(v.string(), v.description('The arranger of the score'))),
        composer: v.optional(v.pipe(v.string(), v.description('The composer of the score'))),
        creationType: v.optional(ScoreCreationTypeSchema),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2000)),
            v.description('Description of the creation'),
          ),
        ),
        license: v.optional(ScoreLicenseSchema),
        licenseText: v.optional(
          v.pipe(v.string(), v.description('The rights info written on the score')),
        ),
        lyricist: v.optional(v.pipe(v.string(), v.description('The lyricist of the score'))),
        privacy: v.optional(ScorePrivacySchema),
        sharingKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-f0-9]{128}$/)),
            v.description(
              'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
            ),
          ),
        ),
        subtitle: v.optional(v.pipe(v.string(), v.description('The subtitle of the score'))),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('Tags describing the score'))),
        title: v.optional(v.pipe(v.string(), v.description('The title of the score'))),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScore: t.procedure
    .input(v.object({ score: v.string(), now: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaborators: t.procedure
    .input(v.object({ score: v.string(), sharingKey: v.optional(v.string()) }))
    .output(v.array(ResourceCollaboratorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreCollaborators: t.procedure
    .input(
      v.object({
        score: v.string(),
        aclAdmin: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
          ),
        ),
        aclRead: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
          ),
        ),
        aclWrite: v.pipe(
          v.optional(v.boolean(), false),
          v.description('`True` if the related user can modify the score.\n'),
        ),
        group: v.optional(
          v.pipe(v.string(), v.description('The unique identifier of a Flat group')),
        ),
        user: v.optional(v.pipe(v.string(), v.description('The unique identifier of a Flat user'))),
        userEmail: v.optional(
          v.pipe(
            v.string(),
            v.description('Fill this field to invite an individual user by email.\n'),
          ),
        ),
        userToken: v.optional(
          v.pipe(v.string(), v.description('Token received in an invitation to join the score.\n')),
        ),
      }),
    )
    .output(ResourceCollaboratorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreCollaboratorsCollaborator: t.procedure
    .input(
      v.object({ score: v.string(), collaborator: v.string(), sharingKey: v.optional(v.string()) }),
    )
    .output(ResourceCollaboratorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCollaboratorsCollaborator: t.procedure
    .input(v.object({ score: v.string(), collaborator: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreComments: t.procedure
    .input(
      v.object({
        score: v.string(),
        sharingKey: v.optional(v.string()),
        type: v.optional(v.picklist(['document', 'inline'])),
        sort: v.optional(v.literal('date')),
        direction: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(v.array(ScoreCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreComments: t.procedure
    .input(
      v.object({
        score: v.string(),
        sharingKey: v.optional(v.string()),
        comment: v.pipe(
          v.string(),
          v.description(
            'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
          ),
        ),
        context: v.optional(ScoreCommentContextSchema),
        mentions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The list of user identifiers mentioned in this comment'),
          ),
        ),
        rawComment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
            ),
          ),
        ),
        replyTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
            ),
          ),
        ),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsComment: t.procedure
    .input(
      v.object({
        score: v.string(),
        comment: v.string(),
        sharingKey: v.optional(v.string()),
        context: v.optional(ScoreCommentContextSchema),
        rawComment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
            v.description(
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
            ),
          ),
        ),
        revision: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
            ),
          ),
        ),
      }),
    )
    .output(ScoreCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsComment: t.procedure
    .input(v.object({ score: v.string(), comment: v.string(), sharingKey: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreCommentsCommentResolved: t.procedure
    .input(v.object({ score: v.string(), comment: v.string(), sharingKey: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreCommentsCommentResolved: t.procedure
    .input(v.object({ score: v.string(), comment: v.string(), sharingKey: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreFork: t.procedure
    .input(
      v.object({
        score: v.string(),
        sharingKey: v.optional(v.string()),
        collection: v.pipe(
          v.optional(v.string(), 'root'),
          v.description(
            'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
          ),
        ),
      }),
    )
    .output(ScoreDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisions: t.procedure
    .input(v.object({ score: v.string(), sharingKey: v.optional(v.string()) }))
    .output(v.array(ScoreRevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreRevisions: t.procedure
    .input(
      v.object({
        score: v.string(),
        autosave: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Must be set to `true` if the revision was created automatically.\n'),
          ),
        ),
        data: v.pipe(
          v.string(),
          v.description(
            'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
          ),
          v.metadata({ examples: ['<score-partwise version="3.0"></score-partwise>'] }),
        ),
        dataEncoding: v.optional(
          v.pipe(
            v.literal('base64'),
            v.description(
              'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description associated to the revision')),
        ),
      }),
    )
    .output(ScoreRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevision: t.procedure
    .input(
      v.object({ score: v.string(), revision: v.string(), sharingKey: v.optional(v.string()) }),
    )
    .output(ScoreRevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreRevisionsRevisionFormat: t.procedure
    .input(
      v.object({
        score: v.string(),
        revision: v.string(),
        format: v.picklist([
          'json',
          'mxl',
          'xml',
          'mp3',
          'wav',
          'midi',
          'thumbnail.png',
          'synchronizationPoints',
        ]),
        sharingKey: v.optional(v.string()),
        parts: v.optional(v.string()),
        onlyCached: v.optional(v.boolean()),
        url: v.optional(v.boolean()),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreSubmissions: t.procedure
    .input(v.object({ score: v.string() }))
    .output(v.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracks: t.procedure
    .input(
      v.object({
        score: v.string(),
        sharingKey: v.optional(v.string()),
        assignment: v.optional(v.string()),
        listAutoTrack: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ScoreTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreTracks: t.procedure
    .input(
      v.object({
        score: v.string(),
        default: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the track should be used as default audio source'),
          ),
        ),
        state: v.optional(ScoreTrackStateSchema),
        synchronizationPoints: v.optional(v.array(ScoreTrackPointSchema)),
        title: v.optional(v.pipe(v.string(), v.description('Title of the track'))),
        url: v.optional(v.pipe(v.string(), v.description('The URL of the track'))),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScoresScoreTracksTrack: t.procedure
    .input(v.object({ score: v.string(), track: v.string(), sharingKey: v.optional(v.string()) }))
    .output(ScoreTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScoresScoreTracksTrack: t.procedure
    .input(
      v.object({
        score: v.string(),
        track: v.string(),
        default: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True if the track should be used as default audio source'),
          ),
        ),
        state: v.optional(ScoreTrackStateSchema),
        synchronizationPoints: v.optional(v.array(ScoreTrackPointSchema)),
        title: v.optional(v.pipe(v.string(), v.description('Title of the track'))),
      }),
    )
    .output(ScoreTrackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScoresScoreTracksTrack: t.procedure
    .input(v.object({ score: v.string(), track: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScoresScoreUntrash: t.procedure.input(v.object({ score: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
