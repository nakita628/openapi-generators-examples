import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNlpAnnotate = os.getNlpAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNlpAnnotate = os.postNlpAnnotate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNlpAnnotateEntities = os.getNlpAnnotateEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNlpAnnotateEntities = os.postNlpAnnotateEntities.handler(async ({ input }) => { throw new Error('Not implemented') })
