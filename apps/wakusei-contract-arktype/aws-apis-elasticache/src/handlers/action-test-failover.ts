import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTestFailover = os.getActionTestFailover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTestFailover = os.postActionTestFailover.handler(async ({ input }) => { throw new Error('Not implemented') })
