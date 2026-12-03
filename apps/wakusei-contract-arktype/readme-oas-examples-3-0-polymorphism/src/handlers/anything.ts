import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnythingAllOfObject = os.postAnythingAllOfObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingAnyOfObject = os.postAnythingAnyOfObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingAnyOfPrimitive = os.postAnythingAnyOfPrimitive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingOneOfObject = os.postAnythingOneOfObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingOneOfPrimitive = os.postAnythingOneOfPrimitive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingOneOfObjectRef = os.postAnythingOneOfObjectRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingNestedOneOfObjectRef = os.postAnythingNestedOneOfObjectRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingNestedOneOfRef = os.postAnythingNestedOneOfRef.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingNestedOneOfObjectWithNestedOneOf =
  os.postAnythingNestedOneOfObjectWithNestedOneOf.handler(async ({ input }) => { throw new Error('Not implemented') })
