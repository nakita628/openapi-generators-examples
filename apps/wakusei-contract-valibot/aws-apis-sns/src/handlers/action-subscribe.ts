import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSubscribe = os.getActionSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSubscribe = os.postActionSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
