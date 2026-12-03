import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSelect = os.getSelect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSelect = os.postSelect.handler(async ({ input }) => { throw new Error('Not implemented') })
