import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putCreateComponent = os.putCreateComponent.handler(async ({ input }) => { throw new Error('Not implemented') })
