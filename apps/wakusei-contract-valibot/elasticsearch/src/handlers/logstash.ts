import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogstashPipelineId = os.getLogstashPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLogstashPipelineId = os.putLogstashPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLogstashPipelineId = os.deleteLogstashPipelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogstashPipeline = os.getLogstashPipeline.handler(async ({ input }) => { throw new Error('Not implemented') })
