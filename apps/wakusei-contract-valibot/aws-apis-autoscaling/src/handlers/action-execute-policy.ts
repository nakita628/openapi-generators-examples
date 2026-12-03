import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionExecutePolicy = os.getActionExecutePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionExecutePolicy = os.postActionExecutePolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
