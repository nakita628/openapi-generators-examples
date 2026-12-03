import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegistersSourceLanguage = os.getRegistersSourceLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getRegistersSourceRegisterLanguageTargetRegisterLanguage =
  os.getRegistersSourceRegisterLanguageTargetRegisterLanguage.handler(async ({ input }) => { throw new Error('Not implemented') })
