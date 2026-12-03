import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRocr100 = os.getRocr100.handler(async ({ input }) => { throw new Error('Not implemented') })
