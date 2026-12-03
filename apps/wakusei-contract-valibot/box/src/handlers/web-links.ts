import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebLinks = os.postWebLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebLinksWebLinkId = os.getWebLinksWebLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebLinksWebLinkId = os.postWebLinksWebLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putWebLinksWebLinkId = os.putWebLinksWebLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebLinksWebLinkId = os.deleteWebLinksWebLinkId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebLinksWebLinkIdTrash = os.getWebLinksWebLinkIdTrash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteWebLinksWebLinkIdTrash = os.deleteWebLinksWebLinkIdTrash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWebLinksWebLinkIdGetSharedLink = os.getWebLinksWebLinkIdGetSharedLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebLinksWebLinkIdAddSharedLink = os.putWebLinksWebLinkIdAddSharedLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebLinksWebLinkIdUpdateSharedLink = os.putWebLinksWebLinkIdUpdateSharedLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putWebLinksWebLinkIdRemoveSharedLink = os.putWebLinksWebLinkIdRemoveSharedLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
