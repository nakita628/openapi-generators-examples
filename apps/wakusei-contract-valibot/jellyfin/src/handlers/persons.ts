import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPersonsNameImagesImageType = os.getPersonsNameImagesImageType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPersonsNameImagesImageTypeImageIndex =
  os.getPersonsNameImagesImageTypeImageIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPersons = os.getPersons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPersonsName = os.getPersonsName.handler(async ({ input }) => { throw new Error('Not implemented') })
