import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWells = os.getWells.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellsTags = os.getWellsTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellsTagFiles = os.getWellsTagFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWellsWellTagNumber = os.getWellsWellTagNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
