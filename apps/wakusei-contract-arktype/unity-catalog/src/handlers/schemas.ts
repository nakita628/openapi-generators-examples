import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemas = os.getSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemas = os.postSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSchemasFullName = os.getSchemasFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSchemasFullName = os.deleteSchemasFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSchemasFullName = os.patchSchemasFullName.handler(async ({ input }) => { throw new Error('Not implemented') })
