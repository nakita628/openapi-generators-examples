import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVocabularyInstanceId = os.postVocabularyInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVocabularyInstanceIdVocabularyId = os.getVocabularyInstanceIdVocabularyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
