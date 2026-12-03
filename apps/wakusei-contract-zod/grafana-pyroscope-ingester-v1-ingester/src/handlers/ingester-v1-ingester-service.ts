import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIngesterV1IngesterServiceBlockMetadata =
  os.postIngesterV1IngesterServiceBlockMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServiceFlush = os.postIngesterV1IngesterServiceFlush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngesterV1IngesterServiceGetBlockStats =
  os.postIngesterV1IngesterServiceGetBlockStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServiceGetProfileStats =
  os.postIngesterV1IngesterServiceGetProfileStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServiceLabelNames =
  os.postIngesterV1IngesterServiceLabelNames.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServiceLabelValues =
  os.postIngesterV1IngesterServiceLabelValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServiceProfileTypes =
  os.postIngesterV1IngesterServiceProfileTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngesterV1IngesterServicePush = os.postIngesterV1IngesterServicePush.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngesterV1IngesterServiceSeries = os.postIngesterV1IngesterServiceSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
