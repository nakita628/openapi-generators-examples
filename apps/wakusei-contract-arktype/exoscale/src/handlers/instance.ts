import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInstanceIdCreateSnapshot = os.postInstanceIdCreateSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInstanceIdPassword = os.getInstanceIdPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdResizeDisk = os.putInstanceIdResizeDisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdResetPassword = os.putInstanceIdResetPassword.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInstanceIdStart = os.putInstanceIdStart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstanceIdEnableTpm = os.postInstanceIdEnableTpm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdScale = os.putInstanceIdScale.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdStop = os.putInstanceIdStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdAddProtection = os.putInstanceIdAddProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInstanceIdField = os.deleteInstanceIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdRemoveProtection = os.putInstanceIdRemoveProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putInstanceIdReset = os.putInstanceIdReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstanceId = os.getInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceId = os.putInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInstanceId = os.deleteInstanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putInstanceIdReboot = os.putInstanceIdReboot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInstance = os.getInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstance = os.postInstance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInstanceInstanceIdRevertSnapshot = os.postInstanceInstanceIdRevertSnapshot.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
