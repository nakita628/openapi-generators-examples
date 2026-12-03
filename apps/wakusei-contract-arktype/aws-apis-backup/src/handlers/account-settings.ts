import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAccountSettings = os.getAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAccountSettings = os.putAccountSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
