import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListKeywordsForDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const dataSourceKeywordsSourceRouter = t.router({
  getDataSourceKeywordsSource: t.procedure
    .input(
      v.object({
        source: v.picklist([
          'AWS_Cloudtrail',
          'AWS_Config',
          'AWS_Security_Hub',
          'AWS_API_Call',
          'MANUAL',
        ]),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListKeywordsForDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
