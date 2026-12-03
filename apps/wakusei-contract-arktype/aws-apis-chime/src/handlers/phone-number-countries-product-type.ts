import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPhoneNumberCountriesProductType = os.getPhoneNumberCountriesProductType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
