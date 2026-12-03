import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategoriesJson = os.getCategoriesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCategoriesJson = os.postCategoriesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
