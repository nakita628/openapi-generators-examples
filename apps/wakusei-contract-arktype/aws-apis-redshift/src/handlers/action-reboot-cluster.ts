import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRebootCluster = os.getActionRebootCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRebootCluster = os.postActionRebootCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
