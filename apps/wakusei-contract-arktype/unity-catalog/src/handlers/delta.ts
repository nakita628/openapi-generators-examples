import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeltaPreviewCommits = os.getDeltaPreviewCommits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeltaPreviewCommits = os.postDeltaPreviewCommits.handler(async ({ input }) => { throw new Error('Not implemented') })
