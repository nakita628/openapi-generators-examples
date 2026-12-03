import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteSubnet = os.getActionDeleteSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteSubnet = os.postActionDeleteSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
