import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAlmawsV1TaskListsPrintouts = os.getAlmawsV1TaskListsPrintouts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAlmawsV1TaskListsPrintouts = os.postAlmawsV1TaskListsPrintouts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAlmawsV1TaskListsPrintoutsPrintoutId =
  os.getAlmawsV1TaskListsPrintoutsPrintoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlmawsV1TaskListsPrintoutsPrintoutId =
  os.postAlmawsV1TaskListsPrintoutsPrintoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlmawsV1TaskListsRequestedResources =
  os.getAlmawsV1TaskListsRequestedResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlmawsV1TaskListsRequestedResources =
  os.postAlmawsV1TaskListsRequestedResources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlmawsV1TaskListsRsLendingRequests =
  os.getAlmawsV1TaskListsRsLendingRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlmawsV1TaskListsRsLendingRequests =
  os.postAlmawsV1TaskListsRsLendingRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAlmawsV1TaskListsTest = os.getAlmawsV1TaskListsTest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAlmawsV1TaskListsTest = os.postAlmawsV1TaskListsTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
