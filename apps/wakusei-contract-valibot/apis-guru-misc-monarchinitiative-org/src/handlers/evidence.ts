import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvidenceGraphId = os.getEvidenceGraphId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEvidenceGraphIdTable = os.getEvidenceGraphIdTable.handler(async ({ input }) => { throw new Error('Not implemented') })
