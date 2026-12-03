import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImages = os.getImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postImages = os.postImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImages = os.deleteImages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesByIdImageId = os.getImagesByIdImageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImagesByIdImageId = os.deleteImagesByIdImageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesByIdImageIdCheck = os.getImagesByIdImageIdCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesByIdImageIdContent = os.getImagesByIdImageIdContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesByIdImageIdContentFiles = os.getImagesByIdImageIdContentFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesByIdImageIdContentJava = os.getImagesByIdImageIdContentJava.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesByIdImageIdContentCtype = os.getImagesByIdImageIdContentCtype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesByIdImageIdVuln = os.getImagesByIdImageIdVuln.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesByIdImageIdVulnVtype = os.getImagesByIdImageIdVulnVtype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigest = os.getImagesImageDigest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteImagesImageDigest = os.deleteImagesImageDigest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesImageDigestArtifactsFileContentSearch =
  os.getImagesImageDigestArtifactsFileContentSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesImageDigestArtifactsRetrievedFiles =
  os.getImagesImageDigestArtifactsRetrievedFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesImageDigestArtifactsSecretSearch =
  os.getImagesImageDigestArtifactsSecretSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesImageDigestCheck = os.getImagesImageDigestCheck.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestContent = os.getImagesImageDigestContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestContentFiles = os.getImagesImageDigestContentFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestContentJava = os.getImagesImageDigestContentJava.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestContentMalware = os.getImagesImageDigestContentMalware.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestContentCtype = os.getImagesImageDigestContentCtype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestMetadata = os.getImagesImageDigestMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestMetadataMtype = os.getImagesImageDigestMetadataMtype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestSbomsNative = os.getImagesImageDigestSbomsNative.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getImagesImageDigestVuln = os.getImagesImageDigestVuln.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImagesImageDigestVulnVtype = os.getImagesImageDigestVulnVtype.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
