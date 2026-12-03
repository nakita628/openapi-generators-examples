import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPauseCluster = os.getActionPauseCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPauseCluster = os.postActionPauseCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
