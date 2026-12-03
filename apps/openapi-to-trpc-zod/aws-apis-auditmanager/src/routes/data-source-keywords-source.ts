import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListKeywordsForDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const dataSourceKeywordsSourceRouter = t.router({
  getDataSourceKeywordsSource: t.procedure
    .input(
      z.object({
        source: z.enum([
          'AWS_Cloudtrail',
          'AWS_Config',
          'AWS_Security_Hub',
          'AWS_API_Call',
          'MANUAL',
        ]),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListKeywordsForDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
