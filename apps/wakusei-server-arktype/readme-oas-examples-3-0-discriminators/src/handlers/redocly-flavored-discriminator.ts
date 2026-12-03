import { os } from '@orpc/server'
import { type } from 'arktype'
import { BaseVehicleSchema } from '../components'

export const patchRedoclyFlavoredDiscriminator = os
  .route({
    method: 'PATCH',
    path: '/redocly-flavored-discriminator',
    tags: ['Quirks'],
    summary: 'Discriminator without `anyOf` or `oneOf` that Redocly supports',
    description:
      'Redocly allows users to define [a discriminator mapping without an `anyOf` or `oneOf` that contains the discriminated objects](https://redocly.com/docs/resources/discriminator#allof-for-inheritance). This endpoint demonstrates that.',
  })
  .input(
    type({
      'vehicle?': BaseVehicleSchema,
      'some_other_property?': type('string').describe(
        'Some other property that should render alongside the discriminated property',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
