import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Docs = os.getV1Docs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1 = os.getV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Names = os.getV1Names.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Lists = os.getV1Lists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Swatch = os.getV1Swatch.handler(async ({ input }) => { throw new Error('Not implemented') })
