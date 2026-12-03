import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.union([
      v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
      v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
