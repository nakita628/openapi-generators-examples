import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDefenderDevices = os.getDefenderDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDefenderDevicesDefenderDevice = os.getDefenderDevicesDefenderDevice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
