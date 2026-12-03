import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLines = os.getLines.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLinesLineServices = os.getLinesLineServices.handler(async ({ input }) => { throw new Error('Not implemented') })
