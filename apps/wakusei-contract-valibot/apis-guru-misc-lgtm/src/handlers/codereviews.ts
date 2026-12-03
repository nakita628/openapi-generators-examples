import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCodereviewsProjectId = os.postCodereviewsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCodereviewsReviewId = os.getCodereviewsReviewId.handler(async ({ input }) => { throw new Error('Not implemented') })
