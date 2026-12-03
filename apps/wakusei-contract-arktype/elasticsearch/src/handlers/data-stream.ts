import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataStreamName = os.getDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDataStreamName = os.putDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataStreamName = os.deleteDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamStats = os.getDataStreamStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamNameStats = os.getDataStreamNameStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamNameLifecycle = os.getDataStreamNameLifecycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDataStreamNameLifecycle = os.putDataStreamNameLifecycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDataStreamNameLifecycle = os.deleteDataStreamNameLifecycle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataStreamNameOptions = os.getDataStreamNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDataStreamNameOptions = os.putDataStreamNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataStreamNameOptions = os.deleteDataStreamNameOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataStream = os.getDataStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamNameMappings = os.getDataStreamNameMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDataStreamNameMappings = os.putDataStreamNameMappings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataStreamNameSettings = os.getDataStreamNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDataStreamNameSettings = os.putDataStreamNameSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDataStreamMigrateName = os.postDataStreamMigrateName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDataStreamModify = os.postDataStreamModify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataStreamPromoteName = os.postDataStreamPromoteName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
