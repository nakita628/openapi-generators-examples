import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1CreateCorpus = os.postV1CreateCorpus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeleteCorpus = os.postV1DeleteCorpus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DeleteDoc = os.postV1DeleteDoc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Index = os.postV1Index.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ListCorpora = os.postV1ListCorpora.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Query = os.postV1Query.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResetCorpus = os.postV1ResetCorpus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1StreamQuery = os.postV1StreamQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Upload = os.postV1Upload.handler(async ({ input }) => { throw new Error('Not implemented') })
