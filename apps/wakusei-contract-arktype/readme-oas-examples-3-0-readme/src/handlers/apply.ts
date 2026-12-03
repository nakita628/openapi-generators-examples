import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApply = os.getApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApply = os.postApply.handler(async ({ input }) => { throw new Error('Not implemented') })
