import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV4EncodedFullHashesEncodedRequest = os.getV4EncodedFullHashesEncodedRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4EncodedUpdatesEncodedRequest = os.getV4EncodedUpdatesEncodedRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV4FullHashesFind = os.postV4FullHashesFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4ThreatHits = os.postV4ThreatHits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4ThreatListUpdatesFetch = os.postV4ThreatListUpdatesFetch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV4ThreatLists = os.getV4ThreatLists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4ThreatMatchesFind = os.postV4ThreatMatchesFind.handler(async ({ input }) => { throw new Error('Not implemented') })
