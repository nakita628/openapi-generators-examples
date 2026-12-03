import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPublish = os.getActionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPublish = os.postActionPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
