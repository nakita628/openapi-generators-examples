import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV13Deployments = os.postV13Deployments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV13DeploymentsIdOrUrl = os.getV13DeploymentsIdOrUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV13DeploymentsId = os.deleteV13DeploymentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
