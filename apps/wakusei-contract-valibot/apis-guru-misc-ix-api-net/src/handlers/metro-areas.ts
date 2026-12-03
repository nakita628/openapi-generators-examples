import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMetroAreas = os.getMetroAreas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMetroAreasId = os.getMetroAreasId.handler(async ({ input }) => { throw new Error('Not implemented') })
