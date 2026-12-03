import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteListener = os.getActionDeleteListener.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteListener = os.postActionDeleteListener.handler(async ({ input }) => { throw new Error('Not implemented') })
