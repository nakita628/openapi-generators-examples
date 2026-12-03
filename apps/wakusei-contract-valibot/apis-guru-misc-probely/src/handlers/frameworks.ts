import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFrameworks = os.getFrameworks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFrameworksId = os.getFrameworksId.handler(async ({ input }) => { throw new Error('Not implemented') })
