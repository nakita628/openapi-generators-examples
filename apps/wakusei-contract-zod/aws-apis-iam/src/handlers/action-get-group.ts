import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetGroup = os.getActionGetGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetGroup = os.postActionGetGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
