import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCsps = os.getCsps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCspsCategories = os.getCspsCategories.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCspsFind = os.getCspsFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCspsId = os.getCspsId.handler(async ({ input }) => { throw new Error('Not implemented') })
