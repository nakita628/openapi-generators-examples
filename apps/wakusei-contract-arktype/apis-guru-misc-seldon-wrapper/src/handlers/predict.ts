import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPredict = os.getPredict.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPredict = os.postPredict.handler(async ({ input }) => { throw new Error('Not implemented') })
