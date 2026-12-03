import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateCoipCidr = os.getActionCreateCoipCidr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateCoipCidr = os.postActionCreateCoipCidr.handler(async ({ input }) => { throw new Error('Not implemented') })
