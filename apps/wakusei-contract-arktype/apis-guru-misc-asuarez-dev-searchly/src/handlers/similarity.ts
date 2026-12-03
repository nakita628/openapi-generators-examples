import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSimilarityByContent = os.postSimilarityByContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimilarityBySong = os.getSimilarityBySong.handler(async ({ input }) => { throw new Error('Not implemented') })
