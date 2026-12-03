import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAppstoreV1ApplicationChargesJson = os.postAppstoreV1ApplicationChargesJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppstoreV1InstallationJson = os.deleteAppstoreV1InstallationJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson =
  os.postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAppstoreV1ScriptTagsJson = os.getAppstoreV1ScriptTagsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppstoreV1ScriptTagsJson = os.postAppstoreV1ScriptTagsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppstoreV1ScriptTagsScriptTagIdJson =
  os.getAppstoreV1ScriptTagsScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppstoreV1ScriptTagsScriptTagIdJson =
  os.putAppstoreV1ScriptTagsScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppstoreV1ScriptTagsScriptTagIdJson =
  os.deleteAppstoreV1ScriptTagsScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
