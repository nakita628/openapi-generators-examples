import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJournalInstructions = os.getJournalInstructions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postJournalInstructions = os.postJournalInstructions.handler(async ({ input }) => { throw new Error('Not implemented') })
