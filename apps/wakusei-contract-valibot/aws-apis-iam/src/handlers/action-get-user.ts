import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetUser = os.getActionGetUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetUser = os.postActionGetUser.handler(async ({ input }) => { throw new Error('Not implemented') })
