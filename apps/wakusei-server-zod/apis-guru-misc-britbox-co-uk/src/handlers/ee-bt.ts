import { os } from '@orpc/server'
import * as z from 'zod'
import { EeBtEligibilitySchema } from '../components'

export const getEeBtEligibility = os
  .route({
    method: 'GET',
    path: '/ee-bt/eligibility',
    tags: ['ee', 'bt'],
    description: 'Check whether or not a user is eligible for switching to Bt or EE offers.',
    successDescription: 'Success, returns eligibility data.',
  })
  .input(z.object({ lang: z.string().exactOptional() }))
  .output(EeBtEligibilitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
