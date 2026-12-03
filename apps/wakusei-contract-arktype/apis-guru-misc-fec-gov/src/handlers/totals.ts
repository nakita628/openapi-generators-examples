import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTotalsByEntity = os.getTotalsByEntity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTotalsEntityType = os.getTotalsEntityType.handler(async ({ input }) => { throw new Error('Not implemented') })
