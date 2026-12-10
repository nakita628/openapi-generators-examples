import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTests = os.postTests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestsServiceServiceId = os.getTestsServiceServiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestsServiceServiceIdCount = os.getTestsServiceServiceIdCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestsId = os.getTestsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestsIdMessagesTestCaseId = os.getTestsIdMessagesTestCaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestsIdTestCaseResult = os.postTestsIdTestCaseResult.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTestsIdEventsTestCaseId = os.getTestsIdEventsTestCaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
