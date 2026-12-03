import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasIntegrationId = os.getDbaasIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasIntegrationId = os.putDbaasIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasIntegrationId = os.deleteDbaasIntegrationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasIntegration = os.postDbaasIntegration.handler(async ({ input }) => { throw new Error('Not implemented') })
