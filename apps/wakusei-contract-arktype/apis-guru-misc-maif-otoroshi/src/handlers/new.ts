import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNewApikey = os.getNewApikey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNewGroup = os.getNewGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNewService = os.getNewService.handler(async ({ input }) => { throw new Error('Not implemented') })
