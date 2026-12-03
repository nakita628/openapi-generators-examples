import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getXCodeSamples = os.getXCodeSamples.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postXCodeSamples = os.postXCodeSamples.handler(async ({ input }) => { throw new Error('Not implemented') })
