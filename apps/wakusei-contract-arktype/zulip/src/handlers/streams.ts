import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStreamsStreamIdMembers = os.getStreamsStreamIdMembers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStreams = os.getStreams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsStreamId = os.getStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStreamsStreamId = os.deleteStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStreamsStreamId = os.patchStreamsStreamId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStreamsStreamIdEmailAddress = os.getStreamsStreamIdEmailAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postStreamsStreamIdDeleteTopic = os.postStreamsStreamIdDeleteTopic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
