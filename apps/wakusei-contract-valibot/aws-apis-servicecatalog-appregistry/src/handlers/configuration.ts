import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfiguration = os.getConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConfiguration = os.putConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
