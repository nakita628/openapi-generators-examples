import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTagsList = os.postTagsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsDelete = os.postTagsDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsInfo = os.postTagsInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsTimeSeries = os.postTagsTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTagsAllTimeSeries = os.postTagsAllTimeSeries.handler(async ({ input }) => { throw new Error('Not implemented') })
