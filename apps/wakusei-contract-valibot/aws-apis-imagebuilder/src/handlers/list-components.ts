import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postListComponents = os.postListComponents.handler(async ({ input }) => { throw new Error('Not implemented') })
