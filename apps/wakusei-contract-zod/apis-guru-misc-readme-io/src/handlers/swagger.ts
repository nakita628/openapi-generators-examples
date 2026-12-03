import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSwagger = os.postSwagger.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSwaggerId = os.putSwaggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSwaggerId = os.deleteSwaggerId.handler(async ({ input }) => { throw new Error('Not implemented') })
