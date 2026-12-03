import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnything = os.getAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnything = os.postAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnything = os.putAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnything = os.deleteAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnything = os.patchAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingAnything = os.getAnythingAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingAnything = os.postAnythingAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingAnything = os.putAnythingAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnythingAnything = os.deleteAnythingAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnythingAnything = os.patchAnythingAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
