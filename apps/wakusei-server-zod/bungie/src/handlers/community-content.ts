import { os } from '@orpc/server'
import * as z from 'zod'
import { ForumPostSearchResponseSchema } from '../components'

export const getCommunityContentGetSortMediaFilterPage = os
  .route({
    method: 'GET',
    path: '/CommunityContent/Get/{sort}/{mediaFilter}/{page}/',
    tags: ['CommunityContent'],
    description: 'Returns community content.',
    successDescription:
      'Look at the Response property for more information about the nature of this response',
  })
  .input(
    z.object({
      mediaFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      Response: ForumPostSearchResponseSchema.exactOptional(),
      ErrorCode: z.int32().exactOptional(),
      ThrottleSeconds: z.int32().exactOptional(),
      ErrorStatus: z.string().exactOptional(),
      Message: z.string().exactOptional(),
      MessageData: z.record(z.string(), z.string()).exactOptional(),
      DetailedErrorTrace: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
