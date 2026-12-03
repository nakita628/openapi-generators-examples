import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnnotationLayer = os.getAnnotationLayer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnnotationLayer = os.postAnnotationLayer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnnotationLayer = os.deleteAnnotationLayer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationLayerInfo = os.getAnnotationLayerInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationLayerRelatedColumnName = os.getAnnotationLayerRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnnotationLayerPk = os.getAnnotationLayerPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnnotationLayerPk = os.putAnnotationLayerPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnnotationLayerPk = os.deleteAnnotationLayerPk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnnotationLayerPkAnnotation = os.getAnnotationLayerPkAnnotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAnnotationLayerPkAnnotation = os.postAnnotationLayerPkAnnotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAnnotationLayerPkAnnotation = os.deleteAnnotationLayerPkAnnotation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnnotationLayerPkAnnotationAnnotationId =
  os.getAnnotationLayerPkAnnotationAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnnotationLayerPkAnnotationAnnotationId =
  os.putAnnotationLayerPkAnnotationAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAnnotationLayerPkAnnotationAnnotationId =
  os.deleteAnnotationLayerPkAnnotationAnnotationId.handler(async ({ input }) => { throw new Error('Not implemented') })
