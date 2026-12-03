import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRecurrences = os.getRecurrences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRecurrences = os.postRecurrences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRecurrencesId = os.getRecurrencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRecurrencesId = os.putRecurrencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchRecurrencesId = os.patchRecurrencesId.handler(async ({ input }) => { throw new Error('Not implemented') })
