import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataStream = os.getDataStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamStats = os.getDataStreamStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamName = os.getDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDataStreamName = os.putDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataStreamName = os.deleteDataStreamName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataStreamNameStats = os.getDataStreamNameStats.handler(async ({ input }) => { throw new Error('Not implemented') })
