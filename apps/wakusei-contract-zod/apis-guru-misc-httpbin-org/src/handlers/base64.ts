import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBase64Value = os.getBase64Value.handler(async ({ input }) => { throw new Error('Not implemented') })
