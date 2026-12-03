import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLoggedout = os.getLoggedout.handler(async ({ input }) => { throw new Error('Not implemented') })
