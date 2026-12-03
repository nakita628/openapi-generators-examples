import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDefineSuggester = os.getActionDefineSuggester.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDefineSuggester = os.postActionDefineSuggester.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
