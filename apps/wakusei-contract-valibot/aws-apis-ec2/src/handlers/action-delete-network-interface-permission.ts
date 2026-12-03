import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteNetworkInterfacePermission =
  os.getActionDeleteNetworkInterfacePermission.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteNetworkInterfacePermission =
  os.postActionDeleteNetworkInterfacePermission.handler(async ({ input }) => { throw new Error('Not implemented') })
