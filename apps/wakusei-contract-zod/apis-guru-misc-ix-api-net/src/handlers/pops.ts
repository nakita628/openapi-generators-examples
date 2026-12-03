import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPops = os.getPops.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPopsId = os.getPopsId.handler(async ({ input }) => { throw new Error('Not implemented') })
