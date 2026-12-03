import { os } from '@orpc/server'
import { type } from 'arktype'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

export const getSellerStandardsProfile = os
  .route({
    method: 'GET',
    path: '/seller_standards_profile',
    tags: ['seller_standards_profile'],
    description:
      "This call retrieves all the standards profiles for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller's multiple profiles are distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation or at the time of the request.",
    successDescription: 'Success',
  })
  .output(FindSellerStandardsProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSellerStandardsProfileProgramCycle = os
  .route({
    method: 'GET',
    path: '/seller_standards_profile/{program}/{cycle}',
    tags: ['seller_standards_profile'],
    description:
      "This call retrieves a single standards profile for the associated seller. A standards profile is a set of eBay seller metrics and the seller's associated compliance values (either TOP_RATED, ABOVE_STANDARD, or BELOW_STANDARD). A seller can have multiple profiles distinguished by two criteria, a &quot;program&quot; and a &quot;cycle.&quot; A profile's program is one of three regions where the seller may have done business, or PROGRAM_GLOBAL to indicate all marketplaces where the seller has done business. The cycle value specifies whether the standards compliance values were determined at the last official eBay evaluation (CURRENT) or at the time of the request (PROJECTED). Both cycle and a program values are required URI parameters for this method.",
    successDescription: 'Success',
  })
  .input(type({ cycle: type('string'), program: type('string') }))
  .output(StandardsProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
