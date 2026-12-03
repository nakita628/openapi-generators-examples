import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMacrosId = os.getMacrosId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMacros = os.getMacros.handler(async ({ input }) => { throw new Error('Not implemented') })
