import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRecipe = os.postRecipe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipe = os.putRecipe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeAutocomplete = os.getRecipeAutocomplete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeAutocompleteAll = os.getRecipeAutocompleteAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeAutocompleteMine = os.getRecipeAutocompleteMine.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeCategories = os.getRecipeCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeGetActiveRecipe = os.getRecipeGetActiveRecipe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeGetSavedStep = os.postRecipeGetSavedStep.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeGetStepNumber = os.postRecipeGetStepNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipePhotosPending = os.getRecipePhotosPending.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipePostStep = os.postRecipePostStep.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeReviewRepliesReplyId = os.putRecipeReviewRepliesReplyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRecipeReviewRepliesReplyId = os.deleteRecipeReviewRepliesReplyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeReviewReviewId = os.getRecipeReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecipeReviewReviewId = os.putRecipeReviewReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeReviewReviewIdReplies = os.getRecipeReviewReviewIdReplies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRecipeReviewReviewIdReplies = os.postRecipeReviewReviewIdReplies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRecipeScan = os.postRecipeScan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeStepsId = os.getRecipeStepsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeId = os.getRecipeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRecipeId = os.deleteRecipeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeIdZap = os.getRecipeIdZap.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeRecipeIdFeedback = os.postRecipeRecipeIdFeedback.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postRecipeRecipeIdImage = os.postRecipeRecipeIdImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdImages = os.getRecipeRecipeIdImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeRecipeIdNote = os.postRecipeRecipeIdNote.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdNoteNoteId = os.getRecipeRecipeIdNoteNoteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRecipeRecipeIdNoteNoteId = os.putRecipeRecipeIdNoteNoteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRecipeRecipeIdNoteNoteId = os.deleteRecipeRecipeIdNoteNoteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeRecipeIdNotes = os.getRecipeRecipeIdNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdPhotos = os.getRecipeRecipeIdPhotos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdRelated = os.getRecipeRecipeIdRelated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdReview = os.getRecipeRecipeIdReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecipeRecipeIdReview = os.postRecipeRecipeIdReview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdReviewReviewId = os.getRecipeRecipeIdReviewReviewId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putRecipeRecipeIdReviewReviewId = os.putRecipeRecipeIdReviewReviewId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteRecipeRecipeIdReviewReviewId = os.deleteRecipeRecipeIdReviewReviewId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRecipeRecipeIdReviews = os.getRecipeRecipeIdReviews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecipeRecipeIdScans = os.getRecipeRecipeIdScans.handler(async ({ input }) => { throw new Error('Not implemented') })
