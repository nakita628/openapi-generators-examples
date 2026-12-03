import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQr = os.getQr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQr = os.postQr.handler(async ({ input }) => { throw new Error('Not implemented') })
