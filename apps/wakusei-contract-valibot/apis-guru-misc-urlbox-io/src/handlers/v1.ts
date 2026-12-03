import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1RenderSync = os.postV1RenderSync.handler(async ({ input }) => { throw new Error('Not implemented') })
