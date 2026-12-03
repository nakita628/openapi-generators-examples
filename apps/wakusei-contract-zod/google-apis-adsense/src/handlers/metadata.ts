import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetadataDimensions = os.getMetadataDimensions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetadataMetrics = os.getMetadataMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
