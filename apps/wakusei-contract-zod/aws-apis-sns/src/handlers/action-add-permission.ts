import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAddPermission = os.getActionAddPermission.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAddPermission = os.postActionAddPermission.handler(async ({ input }) => { throw new Error('Not implemented') })
