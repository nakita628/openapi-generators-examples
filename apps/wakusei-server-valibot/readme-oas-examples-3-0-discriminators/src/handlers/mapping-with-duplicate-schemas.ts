import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.union([
      v.intersect([
        OptionOneNoDiscSchema,
        v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
      ]),
      v.intersect([
        OptionTwoNoDiscSchema,
        v.object({ discrimValue: v.picklist(['twoA', 'twoB']) }),
      ]),
      v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
