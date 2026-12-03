import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUntagResource = os.postUntagResource.handler(async ({ input }) => { throw new Error('Not implemented') })
