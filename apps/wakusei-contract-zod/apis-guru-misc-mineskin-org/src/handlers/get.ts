import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetDelay = os.getGetDelay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGetIdId = os.getGetIdId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGetListPage = os.getGetListPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGetUuidUuid = os.getGetUuidUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
