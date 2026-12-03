import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceInstances = os.getServiceInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceInstancesId = os.getServiceInstancesId.handler(async ({ input }) => { throw new Error('Not implemented') })
