import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShortCodes = os.getShortCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShortCodesId = os.getShortCodesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchShortCodesId = os.patchShortCodesId.handler(async ({ input }) => { throw new Error('Not implemented') })
