import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublicationIdForPublicationSlug = os.getPublicationIdForPublicationSlug.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPublicationPublicationId = os.getPublicationPublicationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPublicationPublicationIdArticles = os.getPublicationPublicationIdArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPublicationPublicationIdNewsletter =
  os.getPublicationPublicationIdNewsletter.handler(async ({ input }) => { throw new Error('Not implemented') })
