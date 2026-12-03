import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAbilities = os.getAbilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAbilitiesId = os.getAbilitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
