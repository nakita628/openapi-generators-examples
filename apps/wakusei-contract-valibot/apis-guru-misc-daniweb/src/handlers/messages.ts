import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMessagesMetadataFilters = os.postMessagesMetadataFilters.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMessagesID = os.getMessagesID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesIDMetadata = os.getMessagesIDMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMessagesIDMetadata = os.postMessagesIDMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMessagesIDMetadataCollections = os.getMessagesIDMetadataCollections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
