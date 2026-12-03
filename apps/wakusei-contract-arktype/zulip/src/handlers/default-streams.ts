import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDefaultStreams = os.postDefaultStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDefaultStreams = os.deleteDefaultStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
