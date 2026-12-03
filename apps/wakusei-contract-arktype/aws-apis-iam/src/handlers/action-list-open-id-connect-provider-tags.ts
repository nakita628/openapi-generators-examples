import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListOpenIDConnectProviderTags =
  os.getActionListOpenIDConnectProviderTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListOpenIDConnectProviderTags =
  os.postActionListOpenIDConnectProviderTags.handler(async ({ input }) => { throw new Error('Not implemented') })
