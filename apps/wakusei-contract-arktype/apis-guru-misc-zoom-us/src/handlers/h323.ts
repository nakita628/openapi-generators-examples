import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getH323Devices = os.getH323Devices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postH323Devices = os.postH323Devices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteH323DevicesDeviceId = os.deleteH323DevicesDeviceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchH323DevicesDeviceId = os.patchH323DevicesDeviceId.handler(async ({ input }) => { throw new Error('Not implemented') })
