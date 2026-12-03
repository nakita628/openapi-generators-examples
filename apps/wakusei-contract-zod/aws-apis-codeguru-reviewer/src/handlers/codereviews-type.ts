import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCodereviewsType = os.getCodereviewsType.handler(async ({ input }) => { throw new Error('Not implemented') })
