import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSegments = os.getSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSegments = os.postSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSegmentsId = os.putSegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSegmentsId = os.deleteSegmentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
