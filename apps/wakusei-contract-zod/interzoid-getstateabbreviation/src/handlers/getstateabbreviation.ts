import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetstateabbreviation = os.getGetstateabbreviation.handler(async ({ input }) => { throw new Error('Not implemented') })
