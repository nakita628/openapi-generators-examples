import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFinalizeCutover = os.postFinalizeCutover.handler(async ({ input }) => { throw new Error('Not implemented') })
