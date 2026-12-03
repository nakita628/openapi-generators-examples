import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTransformOutput = os.getTransformOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTransformOutput = os.postTransformOutput.handler(async ({ input }) => { throw new Error('Not implemented') })
