import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postScores = os.postScores.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScore = os.getScoresScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScoresScore = os.putScoresScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScoresScore = os.deleteScoresScore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreCollaborators = os.getScoresScoreCollaborators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScoresScoreCollaborators = os.postScoresScoreCollaborators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScoresScoreCollaboratorsCollaborator =
  os.getScoresScoreCollaboratorsCollaborator.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScoresScoreCollaboratorsCollaborator =
  os.deleteScoresScoreCollaboratorsCollaborator.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreComments = os.getScoresScoreComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScoresScoreComments = os.postScoresScoreComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putScoresScoreCommentsComment = os.putScoresScoreCommentsComment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScoresScoreCommentsComment = os.deleteScoresScoreCommentsComment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putScoresScoreCommentsCommentResolved =
  os.putScoresScoreCommentsCommentResolved.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteScoresScoreCommentsCommentResolved =
  os.deleteScoresScoreCommentsCommentResolved.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScoresScoreFork = os.postScoresScoreFork.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreRevisions = os.getScoresScoreRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScoresScoreRevisions = os.postScoresScoreRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreRevisionsRevision = os.getScoresScoreRevisionsRevision.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScoresScoreRevisionsRevisionFormat =
  os.getScoresScoreRevisionsRevisionFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreSubmissions = os.getScoresScoreSubmissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScoresScoreTracks = os.getScoresScoreTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScoresScoreTracks = os.postScoresScoreTracks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScoresScoreTracksTrack = os.getScoresScoreTracksTrack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putScoresScoreTracksTrack = os.putScoresScoreTracksTrack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScoresScoreTracksTrack = os.deleteScoresScoreTracksTrack.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScoresScoreUntrash = os.postScoresScoreUntrash.handler(async ({ input }) => { throw new Error('Not implemented') })
