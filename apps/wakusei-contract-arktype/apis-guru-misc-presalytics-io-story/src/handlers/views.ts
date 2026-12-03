import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getViewsViewId = os.getViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteViewsViewId = os.deleteViewsViewId.handler(async ({ input }) => { throw new Error('Not implemented') })
