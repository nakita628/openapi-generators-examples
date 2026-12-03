import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1CloudPlugin = os.getApiV1CloudPlugin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1LlmApi = os.getApiV1LlmApi.handler(async ({ input }) => { throw new Error('Not implemented') })
