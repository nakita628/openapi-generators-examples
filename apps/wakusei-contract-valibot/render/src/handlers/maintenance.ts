import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMaintenance = os.getMaintenance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMaintenanceMaintenanceRunID = os.getMaintenanceMaintenanceRunID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchMaintenanceMaintenanceRunID = os.patchMaintenanceMaintenanceRunID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMaintenanceMaintenanceRunIDTrigger =
  os.postMaintenanceMaintenanceRunIDTrigger.handler(async ({ input }) => { throw new Error('Not implemented') })
