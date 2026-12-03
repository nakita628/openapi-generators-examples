import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get3dsecure = os.get3dsecure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post3dsecure = os.post3dsecure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get3dsecureId = os.get3dsecureId.handler(async ({ input }) => { throw new Error('Not implemented') })
