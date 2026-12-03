import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMaintenance = os.getMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMaintenance = os.postMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMaintenanceId = os.putMaintenanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMaintenanceId = os.deleteMaintenanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
