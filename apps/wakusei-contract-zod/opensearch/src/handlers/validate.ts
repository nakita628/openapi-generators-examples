import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getValidateQuery = os.getValidateQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postValidateQuery = os.postValidateQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
