import { os } from '@orpc/server'
import * as z from 'zod'
import { CaseTrackListResponseSchema } from '../components'

export const getCaseTracks = os
  .route({
    method: 'GET',
    path: '/caseTracks',
    tags: ['Case Tracking API'],
    summary: 'Get Case Track list.',
    description: 'Retrieve a list of all tracked cases.',
  })
  .input(
    z.object({
      lastFetchDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      lastFetchDateWithUpdates: z.iso
        .datetime({ offset: true })
        .length(25)
        .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(CaseTrackListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
