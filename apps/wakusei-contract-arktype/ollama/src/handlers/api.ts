import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postApiGenerate = os.postApiGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiChat = os.postApiChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiEmbed = os.postApiEmbed.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiTags = os.getApiTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPs = os.getApiPs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiShow = os.postApiShow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCreate = os.postApiCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiBlobsDigest = os.postApiBlobsDigest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCopy = os.postApiCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPull = os.postApiPull.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiPush = os.postApiPush.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiDelete = os.deleteApiDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiVersion = os.getApiVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiUsage = os.getApiUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiBalance = os.getApiBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
