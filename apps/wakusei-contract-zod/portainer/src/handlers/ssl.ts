import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSsl = os.getSsl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSsl = os.putSsl.handler(async ({ input }) => { throw new Error('Not implemented') })
