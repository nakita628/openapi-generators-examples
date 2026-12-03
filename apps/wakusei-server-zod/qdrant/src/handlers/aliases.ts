import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionsAliasesResponseSchema, UsageSchema } from '../components'

export const getAliases = os
  .route({
    method: 'GET',
    path: '/aliases',
    tags: ['Aliases'],
    summary: 'List collections aliases',
    description: 'Get list of all existing collections aliases',
    successDescription: 'successful operation',
  })
  .output(
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: CollectionsAliasesResponseSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
