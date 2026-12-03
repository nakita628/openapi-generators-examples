import { os } from '@orpc/server'
import * as z from 'zod'
import { GetExportResponseSchema } from '../components'

export const getExportsNameVersionResourceTypeExportType = os
  .route({
    method: 'GET',
    path: '/exports/#name&version&resourceType&exportType',
    description: 'Exports the contents of a Amazon Lex resource in a specified format. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z
        .string()
        .regex(/[a-zA-Z_]+/)
        .min(1)
        .max(100),
      version: z
        .string()
        .regex(/[0-9]+/)
        .min(1)
        .max(64),
      resourceType: z.enum(['BOT', 'INTENT', 'SLOT_TYPE']),
      exportType: z.enum(['ALEXA_SKILLS_KIT', 'LEX']),
    }),
  )
  .output(GetExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
