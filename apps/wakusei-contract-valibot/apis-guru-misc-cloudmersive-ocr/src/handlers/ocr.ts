import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOcrImageToLinesWithLocation = os.postOcrImageToLinesWithLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrImageToWordsWithLocation = os.postOcrImageToWordsWithLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrImageToText = os.postOcrImageToText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPdfToLinesWithLocation = os.postOcrPdfToLinesWithLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPdfToWordsWithLocation = os.postOcrPdfToWordsWithLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPdfToText = os.postOcrPdfToText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPhotoRecognizeBusinessCard = os.postOcrPhotoRecognizeBusinessCard.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPhotoRecognizeForm = os.postOcrPhotoRecognizeForm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPhotoRecognizeFormAdvanced = os.postOcrPhotoRecognizeFormAdvanced.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPhotoRecognizeReceipt = os.postOcrPhotoRecognizeReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPhotoToWordsWithLocation = os.postOcrPhotoToWordsWithLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPhotoToText = os.postOcrPhotoToText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPreprocessingImageBinarize = os.postOcrPreprocessingImageBinarize.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPreprocessingImageBinarizeAdvanced =
  os.postOcrPreprocessingImageBinarizeAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPreprocessingImageGetPageAngle =
  os.postOcrPreprocessingImageGetPageAngle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPreprocessingImageUnrotate = os.postOcrPreprocessingImageUnrotate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrPreprocessingImageUnrotateAdvanced =
  os.postOcrPreprocessingImageUnrotateAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOcrPreprocessingImageUnskew = os.postOcrPreprocessingImageUnskew.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOcrReceiptsPhotoToCsv = os.postOcrReceiptsPhotoToCsv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
