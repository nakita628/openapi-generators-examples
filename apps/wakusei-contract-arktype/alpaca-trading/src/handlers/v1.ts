import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Locates = os.getV1Locates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Locates = os.postV1Locates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocatesLocateId = os.getV1LocatesLocateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1LocatesQuotes = os.getV1LocatesQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
