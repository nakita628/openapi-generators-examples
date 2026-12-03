import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListMetrics = os.getActionListMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListMetrics = os.postActionListMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
