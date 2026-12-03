import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.xor([
      z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
      z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
