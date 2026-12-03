import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommittees = os.getCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteesCommitteeId = os.getCommitteesCommitteeId.handler(async ({ input }) => { throw new Error('Not implemented') })
