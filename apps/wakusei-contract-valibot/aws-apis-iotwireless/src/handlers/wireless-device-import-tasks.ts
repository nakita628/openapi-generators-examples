import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWirelessDeviceImportTasks = os.getWirelessDeviceImportTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
