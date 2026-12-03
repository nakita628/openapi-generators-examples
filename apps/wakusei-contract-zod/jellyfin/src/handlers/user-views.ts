import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserViews = os.getUserViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserViewsGroupingOptions = os.getUserViewsGroupingOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
