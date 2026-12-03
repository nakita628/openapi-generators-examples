import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIntentAddMedia = os.postIntentAddMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntentPlayMedia = os.postIntentPlayMedia.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIntentUpdateMediaAffinity = os.postIntentUpdateMediaAffinity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
