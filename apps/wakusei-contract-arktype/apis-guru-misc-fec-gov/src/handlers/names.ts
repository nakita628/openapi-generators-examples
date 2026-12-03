import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNamesAuditCandidates = os.getNamesAuditCandidates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesAuditCommittees = os.getNamesAuditCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesCandidates = os.getNamesCandidates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNamesCommittees = os.getNamesCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
