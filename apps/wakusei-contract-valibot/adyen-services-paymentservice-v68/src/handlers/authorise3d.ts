import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAuthorise3d = os.postAuthorise3d.handler(async ({ input }) => { throw new Error('Not implemented') })
