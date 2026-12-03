import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetWorkMailServiceResetPassword =
  os.postXAmzTargetWorkMailServiceResetPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
