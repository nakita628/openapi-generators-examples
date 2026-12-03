import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMappingFieldFields = os.getMappingFieldFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapping = os.getMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
