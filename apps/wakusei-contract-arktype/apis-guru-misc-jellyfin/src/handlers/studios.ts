import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStudios = os.getStudios.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudiosName = os.getStudiosName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStudiosNameImagesImageType = os.getStudiosNameImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStudiosNameImagesImageTypeImageIndex =
  os.getStudiosNameImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
