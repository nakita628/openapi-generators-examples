import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatasets = os.getDatasets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsEvents = os.getDatasetsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatasetsUri = os.getDatasetsUri.handler(async ({ input }) => { throw new Error('Not implemented') })
