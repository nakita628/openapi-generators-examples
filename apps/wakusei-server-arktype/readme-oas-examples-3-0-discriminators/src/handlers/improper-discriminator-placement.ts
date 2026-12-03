import { os } from '@orpc/server'
import { type } from 'arktype'
import { GcsImportSchema, S3ImportSchema } from '../components'

export const patchImproperDiscriminatorPlacement = os
  .route({
    method: 'PATCH',
    path: '/improper-discriminator-placement',
    tags: ['Quirks'],
    summary: 'oneOf with a discriminator that is referencing a property up a level',
    description:
      "This operation has a `discriminator` that's in reference to a property a level above it. **This is an improper use of discriminators.** Though this is improper, in this case we should ignore the discriminator instead of failing to render the operation.",
  })
  .input(
    type({
      'connector_type?': "'s3Import' | 'gcsImport'",
      'connector_properties?': type(
        type(GcsImportSchema).and({ connector_type: "'gcsImport'" }),
      ).or(type(S3ImportSchema).and({ connector_type: "'s3Import'" })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
