import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetUserPolicy = os.getActionGetUserPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetUserPolicy = os.postActionGetUserPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
