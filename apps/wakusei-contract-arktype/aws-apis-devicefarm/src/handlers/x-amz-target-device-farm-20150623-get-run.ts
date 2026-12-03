import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetDeviceFarm20150623GetRun =
  os.postXAmzTargetDeviceFarm20150623GetRun.handler(async ({ input }) => { throw new Error('Not implemented') })
