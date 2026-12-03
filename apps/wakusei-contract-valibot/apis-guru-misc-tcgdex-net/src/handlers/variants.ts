import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVariants = os.getVariants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariantsVariant = os.getVariantsVariant.handler(async ({ input }) => { throw new Error('Not implemented') })
