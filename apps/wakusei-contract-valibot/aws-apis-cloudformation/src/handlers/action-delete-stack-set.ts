import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteStackSet = os.getActionDeleteStackSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteStackSet = os.postActionDeleteStackSet.handler(async ({ input }) => { throw new Error('Not implemented') })
