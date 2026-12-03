import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIdApi = os.getIdApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIdDownload = os.getIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get = os.get.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPath = os.getPath.handler(async ({ input }) => { throw new Error('Not implemented') })
