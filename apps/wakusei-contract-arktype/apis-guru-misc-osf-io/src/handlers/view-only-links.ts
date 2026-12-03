import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getViewOnlyLinksLinkId = os.getViewOnlyLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getViewOnlyLinksLinkIdNodes = os.getViewOnlyLinksLinkIdNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
