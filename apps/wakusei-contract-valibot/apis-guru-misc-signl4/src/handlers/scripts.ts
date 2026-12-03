import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScriptsInstances = os.getScriptsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScriptsInstances = os.postScriptsInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsInstancesInstanceId = os.getScriptsInstancesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putScriptsInstancesInstanceId = os.putScriptsInstancesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteScriptsInstancesInstanceId = os.deleteScriptsInstancesInstanceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putScriptsInstancesInstanceIdData = os.putScriptsInstancesInstanceIdData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postScriptsInstancesInstanceIdDisable =
  os.postScriptsInstancesInstanceIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postScriptsInstancesInstanceIdEnable = os.postScriptsInstancesInstanceIdEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScriptsInventory = os.getScriptsInventory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsInventoryParsed = os.getScriptsInventoryParsed.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScriptsInventoryParsedScriptId = os.getScriptsInventoryParsedScriptId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
