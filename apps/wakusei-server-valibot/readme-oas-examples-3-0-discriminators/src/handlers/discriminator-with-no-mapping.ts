import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
