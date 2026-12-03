import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getScripts = os.getScripts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsScriptHash = os.getScriptsScriptHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsScriptHashJson = os.getScriptsScriptHashJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsScriptHashCbor = os.getScriptsScriptHashCbor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsScriptHashRedeemers = os.getScriptsScriptHashRedeemers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScriptsScriptHashUtxos = os.getScriptsScriptHashUtxos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getScriptsDatumDatumHash = os.getScriptsDatumDatumHash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getScriptsDatumDatumHashCbor = os.getScriptsDatumDatumHashCbor.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
