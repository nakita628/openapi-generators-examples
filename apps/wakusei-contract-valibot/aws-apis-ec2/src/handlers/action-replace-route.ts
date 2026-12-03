import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionReplaceRoute = os.getActionReplaceRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionReplaceRoute = os.postActionReplaceRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
