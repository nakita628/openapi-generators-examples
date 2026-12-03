import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSentences = os.getSentences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSentencesId = os.getSentencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
