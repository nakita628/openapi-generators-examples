import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNormLawFirmSearch = os.getNormLawFirmSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormLawFirmSearchNormLawFirmSearchId =
  os.getNormLawFirmSearchNormLawFirmSearchId.handler(async ({ input }) => { throw new Error('Not implemented') })
