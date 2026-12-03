import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAppkey = os.postAppkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAppkey = os.putAppkey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAppkey = os.patchAppkey.handler(async ({ input }) => { throw new Error('Not implemented') })
