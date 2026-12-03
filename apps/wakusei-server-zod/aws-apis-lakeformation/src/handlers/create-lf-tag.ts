import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateLFTagResponseSchema, LFTagValueSchema } from '../components'

export const postCreateLFTag = os
  .route({
    method: 'POST',
    path: '/CreateLFTag',
    description: 'Creates an LF-tag with the specified name and values.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
        })
        .exactOptional(),
      TagKey: z
        .string()
        .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@%]*)$/u)
        .min(1)
        .max(128)
        .meta({ description: 'The key-name for the LF-tag.' }),
      TagValues: z
        .array(LFTagValueSchema)
        .min(1)
        .max(50)
        .meta({ description: 'A list of possible values an attribute can take.' }),
    }),
  )
  .output(CreateLFTagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
