import { os } from '@orpc/server'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

export const patchMappingOfSchemaNames = os
  .route({
    method: 'PATCH',
    path: '/mapping-of-schema-names',
    summary: 'Discriminator with a schema name mapping',
    description: 'Schema names, instead of `$ref` pointers, can be used in discriminator mappings.',
    successDescription: 'Updated',
  })
  .input(
    type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
      type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
