import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGeomarksCopy = os.postGeomarksCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGeomarksNew = os.postGeomarksNew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeomarksGeomarkIdFileFormatExtension =
  os.getGeomarksGeomarkIdFileFormatExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeomarksGeomarkIdBoundingBoxFileFormatExtension =
  os.getGeomarksGeomarkIdBoundingBoxFileFormatExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeomarksGeomarkIdFeatureFileFormatExtension =
  os.getGeomarksGeomarkIdFeatureFileFormatExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeomarksGeomarkIdPartsFileFormatExtension =
  os.getGeomarksGeomarkIdPartsFileFormatExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGeomarksGeomarkIdPointFileFormatExtension =
  os.getGeomarksGeomarkIdPointFileFormatExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
