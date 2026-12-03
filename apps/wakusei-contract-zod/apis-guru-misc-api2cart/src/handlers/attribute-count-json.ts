import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttributeCountJson = os.getAttributeCountJson.handler(async ({ input }) => { throw new Error('Not implemented') })
