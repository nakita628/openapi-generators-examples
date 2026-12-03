import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIngestGeoipDatabaseId = os.getIngestGeoipDatabaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIngestGeoipDatabaseId = os.putIngestGeoipDatabaseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIngestGeoipDatabaseId = os.deleteIngestGeoipDatabaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestIpLocationDatabaseId = os.getIngestIpLocationDatabaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putIngestIpLocationDatabaseId = os.putIngestIpLocationDatabaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteIngestIpLocationDatabaseId = os.deleteIngestIpLocationDatabaseId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestPipelineId = os.getIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putIngestPipelineId = os.putIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteIngestPipelineId = os.deleteIngestPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestGeoipStats = os.getIngestGeoipStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestGeoipDatabase = os.getIngestGeoipDatabase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestIpLocationDatabase = os.getIngestIpLocationDatabase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestPipeline = os.getIngestPipeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestProcessorGrok = os.getIngestProcessorGrok.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestPipelineSimulate = os.getIngestPipelineSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngestPipelineSimulate = os.postIngestPipelineSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestPipelineIdSimulate = os.getIngestPipelineIdSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIngestPipelineIdSimulate = os.postIngestPipelineIdSimulate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIngestSimulate = os.getIngestSimulate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngestSimulate = os.postIngestSimulate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIngestIndexSimulate = os.getIngestIndexSimulate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIngestIndexSimulate = os.postIngestIndexSimulate.handler(async ({ input }) => { throw new Error('Not implemented') })
