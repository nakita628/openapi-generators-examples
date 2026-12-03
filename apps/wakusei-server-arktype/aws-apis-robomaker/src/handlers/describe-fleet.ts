import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeFleetResponseSchema } from '../components'

export const postDescribeFleet = os
  .route({
    method: 'POST',
    path: '/describeFleet',
    description:
      '<p>Describes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      fleet: type('string')
        .and(/arn:.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
    }),
  )
  .output(DescribeFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
