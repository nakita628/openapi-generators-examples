import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRollbackStack = os.getActionRollbackStack.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRollbackStack = os.postActionRollbackStack.handler(async ({ input }) => { throw new Error('Not implemented') })
