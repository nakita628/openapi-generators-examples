import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeployTarget = os.getDeployTarget.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDeployTargetId = os.getDeployTargetId.handler(async ({ input }) => { throw new Error('Not implemented') })
