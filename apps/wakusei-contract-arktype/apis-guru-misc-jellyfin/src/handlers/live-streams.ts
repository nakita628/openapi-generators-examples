import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLiveStreamsClose = os.postLiveStreamsClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLiveStreamsOpen = os.postLiveStreamsOpen.handler(async ({ input }) => { throw new Error('Not implemented') })
