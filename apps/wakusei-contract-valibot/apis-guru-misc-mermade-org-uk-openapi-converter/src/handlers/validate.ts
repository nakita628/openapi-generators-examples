import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getValidate = os.getValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postValidate = os.postValidate.handler(async ({ input }) => { throw new Error('Not implemented') })
