import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConvert = os.getConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConvert = os.postConvert.handler(async ({ input }) => { throw new Error('Not implemented') })
