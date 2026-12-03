import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNavigationViews = os.getNavigationViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNavigationViews = os.postNavigationViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNavigationViewsFragment = os.deleteNavigationViewsFragment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchNavigationViewsFragment = os.patchNavigationViewsFragment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
