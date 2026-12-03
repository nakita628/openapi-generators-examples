import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteFleetResponseSchema } from '../components'

export const postDeleteFleet = os
  .route({
    method: 'POST',
    path: '/deleteFleet',
    description: 'Deletes a fleet. Prevents users from accessing previously associated websites. ',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    }),
  )
  .output(DeleteFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
