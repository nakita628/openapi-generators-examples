import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPermissionsSecurableTypeFullName = os.getPermissionsSecurableTypeFullName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchPermissionsSecurableTypeFullName =
  os.patchPermissionsSecurableTypeFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
