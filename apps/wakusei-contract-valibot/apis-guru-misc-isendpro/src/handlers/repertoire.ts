import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRepertoire = os.postRepertoire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRepertoire = os.putRepertoire.handler(async ({ input }) => { throw new Error('Not implemented') })
