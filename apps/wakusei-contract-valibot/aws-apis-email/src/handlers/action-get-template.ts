import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetTemplate = os.getActionGetTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetTemplate = os.postActionGetTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
