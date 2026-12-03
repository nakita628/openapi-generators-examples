import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postInboundDomains = os.postInboundDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundAddDomain = os.postInboundAddDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundCheckDomain = os.postInboundCheckDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundDeleteDomain = os.postInboundDeleteDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundRoutes = os.postInboundRoutes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundAddRoute = os.postInboundAddRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundUpdateRoute = os.postInboundUpdateRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundDeleteRoute = os.postInboundDeleteRoute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInboundSendRaw = os.postInboundSendRaw.handler(async ({ input }) => { throw new Error('Not implemented') })
