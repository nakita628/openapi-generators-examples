import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(
      type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
      ),
    ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
