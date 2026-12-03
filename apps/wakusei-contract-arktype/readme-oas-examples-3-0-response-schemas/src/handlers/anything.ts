import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingArrayOfPrimitives = os.getAnythingArrayOfPrimitives.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingObject = os.getAnythingObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingMarkdown = os.getAnythingMarkdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingArrayOfObjects = os.getAnythingArrayOfObjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingPolymorphism = os.getAnythingPolymorphism.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingRecursive = os.getAnythingRecursive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingReturnsAsJsonButIsActuallyString =
  os.getAnythingReturnsAsJsonButIsActuallyString.handler(async ({ input }) => { throw new Error('Not implemented') })
