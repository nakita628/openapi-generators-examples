import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDeviceFarm20150623StopRun =
  os.postXAmzTargetDeviceFarm20150623StopRun.handler(async ({ input }) => { throw new Error('Not implemented') })
