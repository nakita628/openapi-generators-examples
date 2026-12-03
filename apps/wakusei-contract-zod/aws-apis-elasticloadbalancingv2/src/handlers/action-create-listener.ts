import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateListener = os.getActionCreateListener.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateListener = os.postActionCreateListener.handler(async ({ input }) => { throw new Error('Not implemented') })
