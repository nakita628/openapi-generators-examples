import { os } from '@orpc/server'
import * as z from 'zod'
import { ListExportErrorsResponseSchema } from '../components'

export const postListExportErrors = os
  .route({
    method: 'POST',
    path: '/ListExportErrors',
    description: 'List export errors.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      exportID: z
        .string()
        .regex(/^export-[0-9a-zA-Z]{17}$/)
        .length(24)
        .meta({ description: 'List export errors request export id.' }),
    }),
  )
  .output(ListExportErrorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
