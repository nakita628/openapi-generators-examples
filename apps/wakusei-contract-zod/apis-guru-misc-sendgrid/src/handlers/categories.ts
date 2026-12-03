import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCategories = os.getCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesStats = os.getCategoriesStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCategoriesStatsSums = os.getCategoriesStatsSums.handler(async ({ input }) => { throw new Error('Not implemented') })
