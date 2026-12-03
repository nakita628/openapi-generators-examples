import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFindingsfilters = os.getFindingsfilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFindingsfilters = os.postFindingsfilters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFindingsfiltersId = os.getFindingsfiltersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFindingsfiltersId = os.deleteFindingsfiltersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFindingsfiltersId = os.patchFindingsfiltersId.handler(async ({ input }) => { throw new Error('Not implemented') })
