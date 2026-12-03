import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Agreements = os.getV1Agreements.handler(async ({ input }) => { throw new Error('Not implemented') })
