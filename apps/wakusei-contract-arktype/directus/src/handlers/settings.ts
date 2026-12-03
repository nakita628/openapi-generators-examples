import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettings = os.getSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSettings = os.patchSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
