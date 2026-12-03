import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSchemaSnapshot = os.getSchemaSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemaApply = os.postSchemaApply.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSchemaDiff = os.postSchemaDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
