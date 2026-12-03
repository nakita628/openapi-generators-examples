import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMaintenanceWindows = os.getMaintenanceWindows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMaintenanceWindows = os.postMaintenanceWindows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMaintenanceWindowsId = os.getMaintenanceWindowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMaintenanceWindowsId = os.putMaintenanceWindowsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMaintenanceWindowsId = os.deleteMaintenanceWindowsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
