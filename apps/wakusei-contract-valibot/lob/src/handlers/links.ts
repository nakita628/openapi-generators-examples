import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLinksLinkId = os.getLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLinksLinkId = os.deleteLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchLinksLinkId = os.patchLinksLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLinks = os.getLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLinks = os.postLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
