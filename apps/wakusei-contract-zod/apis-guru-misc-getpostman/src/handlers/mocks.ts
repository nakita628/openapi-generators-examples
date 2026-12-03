import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMocks = os.getMocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMocks = os.postMocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMocksMockUid = os.getMocksMockUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putMocksMockUid = os.putMocksMockUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMocksMockUid = os.deleteMocksMockUid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMocksMockUidPublish = os.postMocksMockUidPublish.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMocksMockUidUnpublish = os.deleteMocksMockUidUnpublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
