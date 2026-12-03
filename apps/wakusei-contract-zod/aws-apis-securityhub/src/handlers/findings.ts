import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFindingsImport = os.postFindingsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFindingsBatchupdate = os.patchFindingsBatchupdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFindings = os.postFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFindings = os.patchFindings.handler(async ({ input }) => { throw new Error('Not implemented') })
