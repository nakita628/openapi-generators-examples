import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHp = os.getHp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHpHp = os.getHpHp.handler(async ({ input }) => { throw new Error('Not implemented') })
