import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../components'

export const patchMappingWithDuplicateSchemas = os
  .route({
    method: 'PATCH',
    path: '/mapping-with-duplicate-schemas',
    summary: 'Handle a schema with duplicate mapping schemas',
    description:
      'Render a schema with a discriminator, where the mapping reuses a schema more than once.\n> **Note:** the discriminator is `discrimValue`, not `discrim`.',
    successStatus: 201,
  })
  .input(
    z.xor([
      z.intersection(
        OptionOneNoDiscSchema,
        z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
      ),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
      z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
