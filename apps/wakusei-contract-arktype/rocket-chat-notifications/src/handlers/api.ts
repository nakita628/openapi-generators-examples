import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1BannersId = os.getApiV1BannersId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Banners = os.getApiV1Banners.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1BannersDismiss = os.postApiV1BannersDismiss.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PushGet = os.getApiV1PushGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PushToken = os.postApiV1PushToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiV1PushToken = os.deleteApiV1PushToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1PushInfo = os.getApiV1PushInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiV1PushTest = os.postApiV1PushTest.handler(async ({ input }) => { throw new Error('Not implemented') })
