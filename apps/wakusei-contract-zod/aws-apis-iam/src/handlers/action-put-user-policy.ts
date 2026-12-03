import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutUserPolicy = os.getActionPutUserPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutUserPolicy = os.postActionPutUserPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
