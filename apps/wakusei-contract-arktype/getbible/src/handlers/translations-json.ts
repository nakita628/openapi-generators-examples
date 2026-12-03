import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTranslationsJson = os.getTranslationsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
