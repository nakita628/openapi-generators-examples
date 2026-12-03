import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTestType = os.getActionTestType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTestType = os.postActionTestType.handler(async ({ input }) => { throw new Error('Not implemented') })
