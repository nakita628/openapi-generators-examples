import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateNetworkInterfacePermission =
  os.getActionCreateNetworkInterfacePermission.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateNetworkInterfacePermission =
  os.postActionCreateNetworkInterfacePermission.handler(async ({ input }) => { throw new Error('Not implemented') })
