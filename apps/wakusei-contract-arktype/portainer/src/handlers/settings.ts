import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettings = os.getSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettings = os.putSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsPublic = os.getSettingsPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
