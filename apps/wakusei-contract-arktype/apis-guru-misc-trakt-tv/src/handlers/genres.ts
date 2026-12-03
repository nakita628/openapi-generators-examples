import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGenresType = os.getGenresType.handler(async ({ input }) => { throw new Error('Not implemented') })
