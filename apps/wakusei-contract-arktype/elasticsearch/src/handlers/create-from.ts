import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCreateFromSourceDest = os.postCreateFromSourceDest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCreateFromSourceDest = os.putCreateFromSourceDest.handler(async ({ input }) => { throw new Error('Not implemented') })
