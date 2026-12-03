import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStories = os.getStories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStories = os.postStories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStoriesStoryId = os.getStoriesStoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStoriesStoryIdLike = os.putStoriesStoryIdLike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStoriesStoryIdUnlike = os.putStoriesStoryIdUnlike.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStoriesStoryIdViewed = os.postStoriesStoryIdViewed.handler(async ({ input }) => { throw new Error('Not implemented') })
