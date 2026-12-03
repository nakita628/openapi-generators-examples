import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXHeaders = os.postXHeaders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchXHeaders = os.patchXHeaders.handler(async ({ input }) => { throw new Error('Not implemented') })
