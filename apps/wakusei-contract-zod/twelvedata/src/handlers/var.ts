import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVar = os.getVar.handler(async ({ input }) => { throw new Error('Not implemented') })
