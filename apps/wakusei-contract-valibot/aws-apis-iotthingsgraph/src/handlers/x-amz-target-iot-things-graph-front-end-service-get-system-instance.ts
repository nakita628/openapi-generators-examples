import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance =
  os.postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
