import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postViews = os.postViews.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getViewsViewId = os.getViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putViewsViewId = os.putViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteViewsViewId = os.deleteViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postViewsSearch = os.postViewsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postViewsViewIdRowsSearch = os.postViewsViewIdRowsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
