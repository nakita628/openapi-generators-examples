import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMapVersionNumberCopyrightsFormat = os.getMapVersionNumberCopyrightsFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMapVersionNumberCopyrightsCaptionFormat =
  os.getMapVersionNumberCopyrightsCaptionFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat =
  os.getMapVersionNumberCopyrightsMinLonMinLatMaxLonMaxLatFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberCopyrightsZoomXYFormat =
  os.getMapVersionNumberCopyrightsZoomXYFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberStaticimage = os.getMapVersionNumberStaticimage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMapVersionNumberTileLayerStyleZoomXYPbf =
  os.getMapVersionNumberTileLayerStyleZoomXYPbf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberTileLayerStyleZoomXYFormat =
  os.getMapVersionNumberTileLayerStyleZoomXYFormat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberWms = os.getMapVersionNumberWms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberWms = os.getMapVersionNumberWms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml =
  os.getMapVersionNumberWmtsKeyWmtsVersionWMTSCapabilitiesXml.handler(async ({ input }) => { throw new Error('Not implemented') })
