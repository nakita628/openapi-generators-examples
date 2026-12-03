import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHighlights = os.getHighlights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHighlights = os.postHighlights.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHighlightsHighlightId = os.getHighlightsHighlightId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHighlightsHighlightId = os.deleteHighlightsHighlightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchHighlightsHighlightId = os.patchHighlightsHighlightId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
