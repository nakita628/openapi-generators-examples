import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
