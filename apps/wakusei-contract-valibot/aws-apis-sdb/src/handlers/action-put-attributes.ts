import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPutAttributes = os.getActionPutAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPutAttributes = os.postActionPutAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
