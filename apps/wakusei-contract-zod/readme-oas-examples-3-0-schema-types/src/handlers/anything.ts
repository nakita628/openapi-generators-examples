import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnythingStrings = os.postAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingStrings = os.putAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingStringsTopLevelPayloads = os.postAnythingStringsTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAnythingStringsTopLevelPayloads = os.patchAnythingStringsTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingNumbers = os.postAnythingNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingNumbers = os.putAnythingNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnythingNumbers = os.patchAnythingNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingBooleans = os.postAnythingBooleans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnythingBooleans = os.patchAnythingBooleans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingArrays = os.postAnythingArrays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingArraysTopLevelPayloads = os.postAnythingArraysTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAnythingArraysTopLevelPayloads = os.patchAnythingArraysTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingObjects = os.postAnythingObjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingCircular = os.postAnythingCircular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAnythingCircular = os.patchAnythingCircular.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingRawBodyTopLevelPayloads = os.postAnythingRawBodyTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAnythingRawBodyTopLevelPayloads = os.patchAnythingRawBodyTopLevelPayloads.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingQuirks = os.postAnythingQuirks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingQuirksPolymorphism = os.postAnythingQuirksPolymorphism.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnythingQuirksPolymorphism = os.putAnythingQuirksPolymorphism.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAnythingQuirksPolymorphism = os.patchAnythingQuirksPolymorphism.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
