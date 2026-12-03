import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCatchementAreas = os.getCatchementAreas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCatchementAreasId = os.getCatchementAreasId.handler(async ({ input }) => { throw new Error('Not implemented') })
