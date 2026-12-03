import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetRole = os.getActionGetRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetRole = os.postActionGetRole.handler(async ({ input }) => { throw new Error('Not implemented') })
