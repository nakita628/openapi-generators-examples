import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateAppCookieStickinessPolicy =
  os.getActionCreateAppCookieStickinessPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateAppCookieStickinessPolicy =
  os.postActionCreateAppCookieStickinessPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
