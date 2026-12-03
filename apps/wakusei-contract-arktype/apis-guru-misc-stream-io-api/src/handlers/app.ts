import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApp = os.getApp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApp = os.patchApp.handler(async ({ input }) => { throw new Error('Not implemented') })
