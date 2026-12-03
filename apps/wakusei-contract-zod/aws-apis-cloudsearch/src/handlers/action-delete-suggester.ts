import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSuggester = os.getActionDeleteSuggester.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteSuggester = os.postActionDeleteSuggester.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
