import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1 = os.getApiV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Groundhogs = os.getApiV1Groundhogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1GroundhogsSlug = os.getApiV1GroundhogsSlug.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Predictions = os.getApiV1Predictions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Spec = os.getApiV1Spec.handler(async ({ input }) => { throw new Error('Not implemented') })
