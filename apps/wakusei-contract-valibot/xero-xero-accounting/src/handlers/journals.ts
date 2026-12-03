import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJournals = os.getJournals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJournalsJournalID = os.getJournalsJournalID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJournalsJournalNumber = os.getJournalsJournalNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
