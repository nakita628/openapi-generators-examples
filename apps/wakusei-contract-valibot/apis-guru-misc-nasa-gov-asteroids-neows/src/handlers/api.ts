import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApi = os.getApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProjectsIdFormat = os.getApiProjectsIdFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiProjectsFormat = os.getApiProjectsFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
