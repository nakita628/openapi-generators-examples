import { os } from '@orpc/server'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const patchDiscriminatorWithNoMapping = os
  .route({
    method: 'PATCH',
    path: '/discriminator-with-no-mapping',
    summary: 'oneOf with top-level discriminator (no mapping)',
    description:
      'Polymorphic `oneOf` schema with a top-level discriminator and **no** mapping definition.',
    successDescription: 'Updated',
  })
  .input(
    type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
