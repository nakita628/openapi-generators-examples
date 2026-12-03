import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteStack = os.getActionDeleteStack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteStack = os.postActionDeleteStack.handler(async ({ input }) => { throw new Error('Not implemented') })
