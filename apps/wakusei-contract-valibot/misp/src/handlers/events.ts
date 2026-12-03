import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventsRestSearch = os.postEventsRestSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsAdd = os.postEventsAdd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventsEditEventId = os.putEventsEditEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventsDeleteEventId = os.deleteEventsDeleteEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEvents = os.getEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsIndex = os.postEventsIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventsViewEventId = os.getEventsViewEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsPublishEventId = os.postEventsPublishEventId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsUnpublishEventId = os.postEventsUnpublishEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsAddTagEventIdTagIdLocalLocal =
  os.postEventsAddTagEventIdTagIdLocalLocal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventsRemoveTagEventIdTagId = os.postEventsRemoveTagEventIdTagId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEventsEnrichEventEventId = os.postEventsEnrichEventEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
