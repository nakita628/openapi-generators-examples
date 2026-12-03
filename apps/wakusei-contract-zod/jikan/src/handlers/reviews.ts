import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReviewsAnime = os.getReviewsAnime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getReviewsManga = os.getReviewsManga.handler(async ({ input }) => { throw new Error('Not implemented') })
