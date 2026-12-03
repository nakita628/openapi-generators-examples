import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMapping = os.postMapping.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMappingValuesKey = os.getMappingValuesKey.handler(async ({ input }) => { throw new Error('Not implemented') })
