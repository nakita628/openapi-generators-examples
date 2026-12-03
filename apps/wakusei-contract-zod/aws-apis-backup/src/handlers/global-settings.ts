import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGlobalSettings = os.getGlobalSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGlobalSettings = os.putGlobalSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
