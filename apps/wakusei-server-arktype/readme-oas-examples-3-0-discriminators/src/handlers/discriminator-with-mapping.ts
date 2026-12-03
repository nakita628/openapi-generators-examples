import { os } from '@orpc/server'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const patchDiscriminatorWithMapping = os
  .route({
    method: 'PATCH',
    path: '/discriminator-with-mapping',
    summary: 'oneOf with discriminator and mapping',
    description:
      'Polymorphic `oneOf` schema with a top-level discriminator and a mapping definition.',
    successDescription: 'Updated',
  })
  .input(
    type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
