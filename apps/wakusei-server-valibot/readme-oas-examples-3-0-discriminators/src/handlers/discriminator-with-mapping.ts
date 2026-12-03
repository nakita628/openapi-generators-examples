import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
