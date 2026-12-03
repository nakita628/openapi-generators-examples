import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      vehicle: v.optional(BaseVehicleSchema),
      some_other_property: v.pipe(
        v.optional(v.string(), 'default-value'),
        v.description(
          'Some other property that should render alongside the discriminated property',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
