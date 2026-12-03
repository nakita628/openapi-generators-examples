import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      vehicle: BaseVehicleSchema.exactOptional(),
      some_other_property: z
        .string()
        .default('default-value')
        .meta({
          description:
            'Some other property that should render alongside the discriminated property',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
