import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingHeaders = os.getAnythingHeaders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingHeadersSimple = os.getAnythingHeadersSimple.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingHeadersSimple = os.postAnythingHeadersSimple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingPathPrimitiveArrayObject = os.getAnythingPathPrimitiveArrayObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingPathMatrixPrimitiveArrayObject =
  os.getAnythingPathMatrixPrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingPathMatrixPrimitiveArrayObject =
  os.postAnythingPathMatrixPrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingPathLabelPrimitiveArrayObject =
  os.getAnythingPathLabelPrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingPathLabelPrimitiveArrayObject =
  os.postAnythingPathLabelPrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingPathSimplePrimitiveArrayObject =
  os.getAnythingPathSimplePrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingPathSimplePrimitiveArrayObject =
  os.postAnythingPathSimplePrimitiveArrayObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingQuery = os.getAnythingQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingQueryForm = os.getAnythingQueryForm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingQueryForm = os.postAnythingQueryForm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingQuerySpaceDelimited = os.getAnythingQuerySpaceDelimited.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingQueryPipeDelimited = os.getAnythingQueryPipeDelimited.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingQueryDeepObject = os.getAnythingQueryDeepObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingFormData = os.postAnythingFormData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingFormDataForm = os.postAnythingFormDataForm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingFormDataForm = os.putAnythingFormDataForm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingFormDataSpaceDelimited = os.postAnythingFormDataSpaceDelimited.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingFormDataPipeDelimited = os.postAnythingFormDataPipeDelimited.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnythingFormDataDeepObject = os.postAnythingFormDataDeepObject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
