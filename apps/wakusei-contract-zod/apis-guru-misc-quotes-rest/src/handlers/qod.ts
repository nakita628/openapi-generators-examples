import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQod = os.getQod.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQodCategories = os.getQodCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQodLanguages = os.getQodLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
