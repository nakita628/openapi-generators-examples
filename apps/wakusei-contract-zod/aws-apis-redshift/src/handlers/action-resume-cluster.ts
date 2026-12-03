import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResumeCluster = os.getActionResumeCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResumeCluster = os.postActionResumeCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
