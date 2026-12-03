import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetGroupPolicy = os.getActionGetGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetGroupPolicy = os.postActionGetGroupPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
