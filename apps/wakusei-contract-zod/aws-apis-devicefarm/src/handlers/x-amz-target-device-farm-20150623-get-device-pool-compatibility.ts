import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility =
  os.postXAmzTargetDeviceFarm20150623GetDevicePoolCompatibility.handler(async ({ input }) => { throw new Error('Not implemented') })
