import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcesResourceArn = os.getResourcesResourceArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResources = os.getResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesResourceArnRecoveryPoints =
  os.getResourcesResourceArnRecoveryPoints.handler(async ({ input }) => { throw new Error('Not implemented') })
