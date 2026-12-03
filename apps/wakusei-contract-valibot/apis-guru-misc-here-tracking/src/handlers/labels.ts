import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLabelsV4Health = os.getLabelsV4Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsV4Version = os.getLabelsV4Version.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsV4ResourceType = os.getLabelsV4ResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLabelsV4ResourceTypeKeys = os.getLabelsV4ResourceTypeKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLabelsV4ResourceTypeKeysKeyValues = os.getLabelsV4ResourceTypeKeysKeyValues.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getLabelsV4ResourceTypeResourceId = os.getLabelsV4ResourceTypeResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteLabelsV4ResourceTypeResourceId = os.deleteLabelsV4ResourceTypeResourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putLabelsV4ResourceTypeResourceIdBatch =
  os.putLabelsV4ResourceTypeResourceIdBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelsV4ResourceTypeResourceIdKey =
  os.deleteLabelsV4ResourceTypeResourceIdKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLabelsV4ResourceTypeResourceIdKeyValue =
  os.putLabelsV4ResourceTypeResourceIdKeyValue.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLabelsV4ResourceTypeResourceIdKeyValue =
  os.deleteLabelsV4ResourceTypeResourceIdKeyValue.handler(async ({ input }) => { throw new Error('Not implemented') })
