import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1 = os.getApiV1.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Holidays = os.getApiV1Holidays.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1HolidaysHolidayId = os.getApiV1HolidaysHolidayId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Provinces = os.getApiV1Provinces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ProvincesProvinceId = os.getApiV1ProvincesProvinceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1Spec = os.getApiV1Spec.handler(async ({ input }) => { throw new Error('Not implemented') })
