import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGetStreamKey = os.postGetStreamKey.handler(async ({ input }) => { throw new Error('Not implemented') })
