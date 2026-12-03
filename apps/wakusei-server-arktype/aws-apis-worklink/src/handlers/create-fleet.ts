import { os } from '@orpc/server'
import { type } from 'arktype'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

export const postCreateFleet = os
  .route({
    method: 'POST',
    path: '/createFleet',
    description:
      'Creates a fleet. A fleet consists of resources and the configuration that delivers associated websites to authorized users who download and set up the Amazon WorkLink app.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      FleetName: type('string')
        .and(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
        .describe('A unique name for the fleet.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The fleet name to display.'),
      'OptimizeForEndUserLocation?': type('boolean').describe(
        'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags to add to the resource. A tag is a key-value pair.',
      ),
    }),
  )
  .output(CreateFleetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
