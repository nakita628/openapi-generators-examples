import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsAttribute = os.getSettingsAttribute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettings = os.putSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
