import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogsLokiLabels = os.getLogsLokiLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsLokiValues = os.getLogsLokiValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLogsLokiQuery = os.postLogsLokiQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
