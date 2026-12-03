import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSdktypesSdktypeId = os.getSdktypesSdktypeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSdktypes = os.getSdktypes.handler(async ({ input }) => { throw new Error('Not implemented') })
