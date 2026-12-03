import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFact = os.getFact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFact = os.putFact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFact = os.deleteFact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactCategories = os.getFactCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactFod = os.getFactFod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactFodCategories = os.getFactFodCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactNumbers = os.getFactNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactOnthisdayBorn = os.getFactOnthisdayBorn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactOnthisdayDied = os.getFactOnthisdayDied.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactOnthisdayEvent = os.getFactOnthisdayEvent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactRandom = os.getFactRandom.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactSearch = os.getFactSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
