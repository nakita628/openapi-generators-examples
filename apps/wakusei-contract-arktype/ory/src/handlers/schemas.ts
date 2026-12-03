import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemas = os.getSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemasId = os.getSchemasId.handler(async ({ input }) => { throw new Error('Not implemented') })
