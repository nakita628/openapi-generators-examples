import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getYears = os.getYears.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getYearsYear = os.getYearsYear.handler(async ({ input }) => { throw new Error('Not implemented') })
