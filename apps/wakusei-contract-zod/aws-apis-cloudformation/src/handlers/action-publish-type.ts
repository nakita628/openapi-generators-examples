import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionPublishType = os.getActionPublishType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionPublishType = os.postActionPublishType.handler(async ({ input }) => { throw new Error('Not implemented') })
