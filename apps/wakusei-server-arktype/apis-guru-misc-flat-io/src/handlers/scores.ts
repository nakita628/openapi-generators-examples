import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ score: type('string'), 'sharingKey?': type('string') }))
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
    type({
      score: type('string'),
      'arranger?': type('string').describe('The arranger of the score'),
      'composer?': type('string').describe('The composer of the score'),
      'creationType?': ScoreCreationTypeSchema,
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('Description of the creation'),
      'license?': ScoreLicenseSchema,
      'licenseText?': type('string').describe('The rights info written on the score'),
      'lyricist?': type('string').describe('The lyricist of the score'),
      'privacy?': ScorePrivacySchema,
      'sharingKey?': type('string')
        .and(/^[a-f0-9]{128}$/)
        .describe(
          'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
        ),
      'subtitle?': type('string').describe('The subtitle of the score'),
      'tags?': type('string[]').describe('Tags describing the score'),
      'title?': type('string').describe('The title of the score'),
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
  .input(
    type({
      score: type('string'),
      'now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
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
  .input(type({ score: type('string'), 'sharingKey?': type('string') }))
  .output(type(ResourceCollaboratorSchema).array())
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
    type({
      score: type('string'),
      'aclAdmin?': type('boolean').describe(
        '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
      ),
      'aclRead?': type('boolean').describe(
        '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
      ),
      'aclWrite?': type('boolean').describe('`True` if the related user can modify the score.\n'),
      'group?': type('string').describe('The unique identifier of a Flat group'),
      'user?': type('string').describe('The unique identifier of a Flat user'),
      'userEmail?': type('string').describe(
        'Fill this field to invite an individual user by email.\n',
      ),
      'userToken?': type('string').describe('Token received in an invitation to join the score.\n'),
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
    type({ score: type('string'), collaborator: type('string'), 'sharingKey?': type('string') }),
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
  .input(type({ score: type('string'), collaborator: type('string') }))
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
    type({
      score: type('string'),
      'sharingKey?': type('string'),
      'type?': type("'document' | 'inline'"),
      'sort?': type("'date'"),
      'direction?': type("'asc' | 'desc'"),
    }),
  )
  .output(type(ScoreCommentSchema).array())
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
    type({
      score: type('string'),
      'sharingKey?': type('string'),
      comment: type('string').describe(
        'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
      ),
      'context?': ScoreCommentContextSchema,
      'mentions?': type('string[]').describe(
        'The list of user identifiers mentioned in this comment',
      ),
      'rawComment?': type('string').describe(
        'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
      ),
      'replyTo?': type('string').describe(
        'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
      ),
      'revision?': type('string').describe(
        'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      ),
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
    type({
      score: type('string'),
      comment: type('string'),
      'sharingKey?': type('string'),
      'context?': ScoreCommentContextSchema,
      'rawComment?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe(
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
        ),
      'revision?': type('string').describe(
        'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
      ),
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
  .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') }))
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
  .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') }))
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
  .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') }))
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
    type({
      score: type('string'),
      'sharingKey?': type('string'),
      'collection?': type('string').describe(
        'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
      ),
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
  .input(type({ score: type('string'), 'sharingKey?': type('string') }))
  .output(type(ScoreRevisionSchema).array())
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
    type({
      score: type('string'),
      'autosave?': type('boolean').describe(
        'Must be set to `true` if the revision was created automatically.\n',
      ),
      data: type('string').describe(
        'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
      ),
      'dataEncoding?': type("'base64'").describe(
        'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
      ),
      'description?': type('string').describe('A description associated to the revision'),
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
  .input(type({ score: type('string'), revision: type('string'), 'sharingKey?': type('string') }))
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
    type({
      score: type('string'),
      revision: type('string'),
      format: type(
        "'json' | 'mxl' | 'xml' | 'mp3' | 'wav' | 'midi' | 'thumbnail.png' | 'synchronizationPoints'",
      ),
      'sharingKey?': type('string'),
      'parts?': type('string'),
      'onlyCached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'url?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('File'))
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
  .input(type({ score: type('string') }))
  .output(type(AssignmentSubmissionSchema).array())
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
    type({
      score: type('string'),
      'sharingKey?': type('string'),
      'assignment?': type('string'),
      'listAutoTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(ScoreTrackSchema).array())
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
    type({
      score: type('string'),
      'default?': type('boolean').describe(
        'True if the track should be used as default audio source',
      ),
      'state?': ScoreTrackStateSchema,
      'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
      'title?': type('string').describe('Title of the track'),
      'url?': type('string').describe('The URL of the track'),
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
  .input(type({ score: type('string'), track: type('string'), 'sharingKey?': type('string') }))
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
    type({
      score: type('string'),
      track: type('string'),
      'default?': type('boolean').describe(
        'True if the track should be used as default audio source',
      ),
      'state?': ScoreTrackStateSchema,
      'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
      'title?': type('string').describe('Title of the track'),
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
  .input(type({ score: type('string'), track: type('string') }))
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
  .input(type({ score: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
