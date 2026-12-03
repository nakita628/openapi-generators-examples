import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIndicesIndexName = os.getIndicesIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndicesBuckets = os.postIndicesBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndicesCardinality = os.postIndicesCardinality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndicesPercentiles = os.postIndicesPercentiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndicesStatistics = os.postIndicesStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIndices = os.getIndices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIndicesSearch = os.postIndicesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
