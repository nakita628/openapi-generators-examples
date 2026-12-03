import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKeltner = os.getKeltner.handler(async ({ input }) => { throw new Error('Not implemented') })
