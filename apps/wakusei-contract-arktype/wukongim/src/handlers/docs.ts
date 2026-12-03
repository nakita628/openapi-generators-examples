import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocs = os.getDocs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocsOpenapiJson = os.getDocsOpenapiJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocsHealth = os.getDocsHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
