import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLifecycleManyToOne = os.postLifecycleManyToOne.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLifecycleOneToOne = os.postLifecycleOneToOne.handler(async ({ input }) => { throw new Error('Not implemented') })
