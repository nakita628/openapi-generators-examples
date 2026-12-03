import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1ChatCompletions = os.postV1ChatCompletions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Completions = os.postV1Completions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Models = os.getV1Models.handler(async ({ input }) => { throw new Error('Not implemented') })
