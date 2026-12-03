import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFood = os.getFood.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFoodSearch = os.getFoodSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFoodSearch = os.postFoodSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
