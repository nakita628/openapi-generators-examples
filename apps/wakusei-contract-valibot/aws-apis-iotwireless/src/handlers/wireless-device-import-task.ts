import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWirelessDeviceImportTaskId = os.getWirelessDeviceImportTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWirelessDeviceImportTaskId = os.deleteWirelessDeviceImportTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchWirelessDeviceImportTaskId = os.patchWirelessDeviceImportTaskId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postWirelessDeviceImportTask = os.postWirelessDeviceImportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
