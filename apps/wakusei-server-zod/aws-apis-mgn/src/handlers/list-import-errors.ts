import { os } from '@orpc/server'
import * as z from 'zod'
import { ListImportErrorsResponseSchema } from '../components'

export const postListImportErrors = os
  .route({
    method: 'POST',
    path: '/ListImportErrors',
    description: 'List import errors.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      importID: z
        .string()
        .regex(/^import-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'List import errors request import id.' }),
    }),
  )
  .output(ListImportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
