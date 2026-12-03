import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2 = os.postV2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Health = os.getV2Health.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Timestamp = os.getV2Timestamp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Token = os.postV2Token.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Version = os.getV2Version.handler(async ({ input }) => { throw new Error('Not implemented') })
