import { os } from '@orpc/server'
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

export const postScores = os
  .route({
    method: 'POST',
    path: '/scores',
    tags: ['Score'],
    summary: 'Create a new score',
    description:
      "Use this API method to **create a new music score in the current User account**. You will need a MusicXML 3 (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI (`audio/midi`), Guitar Pro (GP3, GP4, GP5, GPX, GP), PowerTab, TuxGuitar, or MuseScore file to create the new Flat document.\n\nThis API call will automatically create the first revision of the document, the score can be modified by the using our web application or by uploading a new revision of this file (`POST /v2/scores/{score}/revisions/{revision}`).\n\nThe currently authenticated user will be granted owner of the file and will be able to add other collaborators (users and groups).\n\nIf no `collection` is specified, the API will create the score in the most appropriate collection. This can be the `root` collection or a different collection based on the user's settings or API authentication method.\nIf a `collection` is specified and this one has more public privacy settings than the score (e.g. `public` vs `private` for the score), the privacy settings of the created score will be adjusted to the collection ones.\nYou can check the adjusted privacy settings in the returned score `privacy`, and optionally adjust these settings if needed using `PUT /scores/{score}`.\n",
    successDescription: 'Score created',
  })
  .input(ScoreCreationSchema)
  .output(ScoreDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScore = os
  .route({
    method: 'GET',
    path: '/scores/{score}',
    tags: ['Score'],
    summary: "Get a score's metadata",
    description:
      'Get the details of a score identified by the `score` parameter in the URL.\nThe currently authenticated user must have at least a read access to the document to use this API call.\n',
    successDescription: 'Score details',
  })
  .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
  .output(ScoreDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScoresScore = os
  .route({
    method: 'PUT',
    path: '/scores/{score}',
    tags: ['Score'],
    summary: "Edit a score's metadata",
    description:
      'This API method allows you to change the metadata of a score document (e.g. its `title` or `privacy`), all the properties are optional.\n\nTo edit the file itself, create a new revision using the appropriate method (`POST /v2/scores/{score}/revisions/{revision}`).\n\nWhen editing the `title`, `subtitle`, `composer`, `lyricist`, `arranger` or `licenseText`, the metadatas will be instantly be updated, and a real-time action will be pushed to update the document lazily.\nThis pending document modification will be automatically be saved as a new version by either a connected client or our internal versioning service.\n',
    successDescription: 'Score details',
  })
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
      tags: z.array(z.string()).meta({ description: 'Tags describing the score' }).exactOptional(),
      title: z.string().meta({ description: 'The title of the score' }).exactOptional(),
    }),
  )
  .output(ScoreDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScoresScore = os
  .route({
    method: 'DELETE',
    path: '/scores/{score}',
    tags: ['Score'],
    summary: 'Delete a score',
    description:
      "This method can be used by the owner/admin (`aclAdmin` rights) of a score as well as regular collaborators.\n\nWhen called by an owner/admin, it will schedule the deletion of the score, its revisions, and complete history.\nThe score won't be accessible anymore after calling this method and the user's quota will directly be updated.\n\nWhen called by a regular collaborator (`aclRead` / `aclWrite`), the score will be unshared (i.e. removed from the account & own collections).\n",
    successStatus: 204,
    successDescription: 'The score has been removed',
  })
  .input(z.object({ score: z.string(), now: z.stringbool().default(false).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreCollaborators = os
  .route({
    method: 'GET',
    path: '/scores/{score}/collaborators',
    tags: ['Score'],
    summary: 'List the collaborators',
    description:
      'This API call will list the different collaborators of a score and their rights on the document. The returned list will at least contain the owner of the document.\n\nCollaborators can be a single user (the object `user` will be populated) or a group (the object `group` will be populated).\n',
    successDescription: 'List of collaborators',
  })
  .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
  .output(z.array(ResourceCollaboratorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreCollaborators = os
  .route({
    method: 'POST',
    path: '/scores/{score}/collaborators',
    tags: ['Score'],
    summary: 'Add a new collaborator',
    description:
      'Share a score with a single user or a group. This API call allows to add, invite and update the collaborators of a resource.\n- To add an existing Flat user to the resource, specify its unique identifier in the `user` property.\n- To invite an external user to the resource, specify its email in the `userEmail` property.\n- To add a Flat group to the resource, specify its unique identifier in the `group` property.\n- To update an existing collaborator, process the same request with different rights.\n',
    successDescription: 'The newly added collaborator metadata',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreCollaboratorsCollaborator = os
  .route({
    method: 'GET',
    path: '/scores/{score}/collaborators/{collaborator}',
    tags: ['Score'],
    summary: 'Get a collaborator',
    description: 'Get the information about a collaborator (User or Group).\n',
    successDescription: 'Collaborator information',
  })
  .input(
    z.object({
      score: z.string(),
      collaborator: z.string(),
      sharingKey: z.string().exactOptional(),
    }),
  )
  .output(ResourceCollaboratorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScoresScoreCollaboratorsCollaborator = os
  .route({
    method: 'DELETE',
    path: '/scores/{score}/collaborators/{collaborator}',
    tags: ['Score'],
    summary: 'Delete a collaborator',
    description: 'Remove the specified collaborator from the score\n',
    successStatus: 204,
    successDescription: 'The collaborator has been removed',
  })
  .input(z.object({ score: z.string(), collaborator: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreComments = os
  .route({
    method: 'GET',
    path: '/scores/{score}/comments',
    tags: ['Score'],
    summary: 'List comments',
    description:
      'This method lists the different comments added on a music score (documents and inline) sorted by their post dates.',
    successDescription: 'The comments of the score',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreComments = os
  .route({
    method: 'POST',
    path: '/scores/{score}/comments',
    tags: ['Score'],
    summary: 'Post a new comment',
    description:
      "Post a document or a contextualized comment on a document.\n\nPlease note that this method includes an anti-spam system for public scores. We don't guarantee that your comments will be accepted and displayed to end-user. Comments are be blocked by returning a `403` HTTP error and hidden from other users when the `spam` property is `true`.\n",
    successDescription: 'The new comment',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScoresScoreCommentsComment = os
  .route({
    method: 'PUT',
    path: '/scores/{score}/comments/{comment}',
    tags: ['Score'],
    summary: 'Update an existing comment',
    successDescription: 'The edited comment',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScoresScoreCommentsComment = os
  .route({
    method: 'DELETE',
    path: '/scores/{score}/comments/{comment}',
    tags: ['Score'],
    summary: 'Delete a comment',
    successStatus: 204,
    successDescription: 'The comment has been deleted',
  })
  .input(
    z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScoresScoreCommentsCommentResolved = os
  .route({
    method: 'PUT',
    path: '/scores/{score}/comments/{comment}/resolved',
    tags: ['Score'],
    summary: 'Mark the comment as resolved',
    successStatus: 204,
    successDescription: 'The comment has been marked as resolved',
  })
  .input(
    z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScoresScoreCommentsCommentResolved = os
  .route({
    method: 'DELETE',
    path: '/scores/{score}/comments/{comment}/resolved',
    tags: ['Score'],
    summary: 'Mark the comment as unresolved',
    successStatus: 204,
    successDescription: 'The comment has been unmarked as resolved',
  })
  .input(
    z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreFork = os
  .route({
    method: 'POST',
    path: '/scores/{score}/fork',
    tags: ['Score', 'Class'],
    summary: 'Fork a score',
    description:
      'This API call will make a copy of the last revision of the specified score and create a new score. The copy of the score will have a privacy set to `private`.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, the inline and contextualized comments will be accessible in the child document.\n',
    successDescription: 'Score details',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreRevisions = os
  .route({
    method: 'GET',
    path: '/scores/{score}/revisions',
    tags: ['Score'],
    summary: 'List the revisions',
    description:
      'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to list all of them, sorted by last modification.\n\nDepending the plan of the account, this list can be trunked to the few last revisions.\n',
    successDescription: 'List of revisions',
  })
  .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
  .output(z.array(ScoreRevisionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreRevisions = os
  .route({
    method: 'POST',
    path: '/scores/{score}/revisions',
    tags: ['Score'],
    summary: 'Create a new revision',
    description: 'Update a score by uploading a new revision for this one.\n',
    successDescription: 'The new created revision metadata',
  })
  .input(
    z.object({
      score: z.string(),
      autosave: z
        .boolean()
        .meta({ description: 'Must be set to `true` if the revision was created automatically.\n' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreRevisionsRevision = os
  .route({
    method: 'GET',
    path: '/scores/{score}/revisions/{revision}',
    tags: ['Score'],
    summary: 'Get a score revision',
    description:
      'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to get a specific\nrevision metadata.\n',
    successDescription: 'Revision metadata',
  })
  .input(
    z.object({ score: z.string(), revision: z.string(), sharingKey: z.string().exactOptional() }),
  )
  .output(ScoreRevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreRevisionsRevisionFormat = os
  .route({
    method: 'GET',
    path: '/scores/{score}/revisions/{revision}/{format}',
    tags: ['Score'],
    summary: 'Get a score revision data',
    description:
      'Retrieve the file corresponding to a score revision (the following formats are available): Flat JSON/Adagio JSON `json`, MusicXML\n`mxl`/`xml`, MP3 `mp3`, WAV `wav`, MIDI `midi`, a tumbnail of the first page `thumbnail.png` or auto sync points `synchronizationPoints`.\n',
    successDescription: 'Revision data',
  })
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
      onlyCached: z.stringbool().exactOptional(),
      url: z.stringbool().exactOptional(),
    }),
  )
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreSubmissions = os
  .route({
    method: 'GET',
    path: '/scores/{score}/submissions',
    tags: ['Score', 'Class'],
    summary: 'List submissions related to the score',
    description:
      'This API call will list the different assignments submissions where the score is attached. This method can be used by anyone that are part of the organization and have at least read access to the document.\n',
    successDescription: 'List of submissions',
  })
  .input(z.object({ score: z.string() }))
  .output(z.array(AssignmentSubmissionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreTracks = os
  .route({
    method: 'GET',
    path: '/scores/{score}/tracks',
    tags: ['Score'],
    summary: 'List the audio or video tracks linked to a score',
    successDescription: 'List of tracks',
  })
  .input(
    z.object({
      score: z.string(),
      sharingKey: z.string().exactOptional(),
      assignment: z.string().exactOptional(),
      listAutoTrack: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(ScoreTrackSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreTracks = os
  .route({
    method: 'POST',
    path: '/scores/{score}/tracks',
    tags: ['Score'],
    summary: 'Add a new video or audio track to the score',
    description:
      'Use this method to add new track to the score. This track can then be played on flat.io or in an embedded score.\nThis API method support medias hosted on SoundCloud, YouTube and Vimeo.\n',
    successDescription: 'Created track',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScoresScoreTracksTrack = os
  .route({
    method: 'GET',
    path: '/scores/{score}/tracks/{track}',
    tags: ['Score'],
    summary: 'Retrieve the details of an audio or video track linked to a score',
    successDescription: 'Track details',
  })
  .input(z.object({ score: z.string(), track: z.string(), sharingKey: z.string().exactOptional() }))
  .output(ScoreTrackSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putScoresScoreTracksTrack = os
  .route({
    method: 'PUT',
    path: '/scores/{score}/tracks/{track}',
    tags: ['Score'],
    summary: 'Update an audio or video track linked to a score',
    successDescription: 'Updated track',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScoresScoreTracksTrack = os
  .route({
    method: 'DELETE',
    path: '/scores/{score}/tracks/{track}',
    tags: ['Score'],
    summary: 'Remove an audio or video track linked to the score',
    successStatus: 204,
    successDescription: 'Track removed',
  })
  .input(z.object({ score: z.string(), track: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScoresScoreUntrash = os
  .route({
    method: 'POST',
    path: '/scores/{score}/untrash',
    tags: ['Score'],
    summary: 'Untrash a score',
    description:
      'This method will remove the score from the `trash` collection and from the deletion queue, and add it back to the original collections.\n',
    successStatus: 204,
    successDescription: 'The score has been untrashed',
  })
  .input(z.object({ score: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
