import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionBuildSuggesters = os.getActionBuildSuggesters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionBuildSuggesters = os.postActionBuildSuggesters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
