import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getJsonEmailYOURAPIKEYHEREUSEREMAILHERE =
  os.getJsonEmailYOURAPIKEYHEREUSEREMAILHERE.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE =
  os.getJsonPhoneYOURAPIKEYHEREUSERPHONEHERE.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getJsonUrlYOURAPIKEYHEREURLHERE = os.getJsonUrlYOURAPIKEYHEREURLHERE.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
