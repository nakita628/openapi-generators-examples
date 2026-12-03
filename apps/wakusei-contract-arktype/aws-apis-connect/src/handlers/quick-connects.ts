import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuickConnectsInstanceId = os.getQuickConnectsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuickConnectsInstanceId = os.putQuickConnectsInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuickConnectsInstanceIdQuickConnectId =
  os.getQuickConnectsInstanceIdQuickConnectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQuickConnectsInstanceIdQuickConnectId =
  os.deleteQuickConnectsInstanceIdQuickConnectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuickConnectsInstanceIdQuickConnectIdConfig =
  os.postQuickConnectsInstanceIdQuickConnectIdConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuickConnectsInstanceIdQuickConnectIdName =
  os.postQuickConnectsInstanceIdQuickConnectIdName.handler(async ({ input }) => { throw new Error('Not implemented') })
