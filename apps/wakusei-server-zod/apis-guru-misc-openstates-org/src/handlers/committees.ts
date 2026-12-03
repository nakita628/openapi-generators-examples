import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  OrgClassificationSchema,
} from '../components'

export const getCommittees = os
  .route({
    method: 'GET',
    path: '/committees',
    tags: ['committees'],
    summary: 'Committee List',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      jurisdiction: z
        .string()
        .meta({ description: 'Filter by jurisdiction name or ID.' })
        .exactOptional(),
      classification: CommitteeClassificationSchema.exactOptional(),
      parent: z
        .string()
        .meta({ description: 'ocd-organization ID of parent committee.' })
        .exactOptional(),
      chamber: OrgClassificationSchema.meta({
        description: 'Chamber of committee, generally upper or lower.',
      }).exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommitteeIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional includes for the Committee response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(CommitteeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommitteesCommitteeId = os
  .route({
    method: 'GET',
    path: '/committees/{committee_id}',
    tags: ['committees'],
    summary: 'Committee Detail',
    description: 'Get details on a single committee by ID.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      committee_id: z.string(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CommitteeIncludeSchema),
        )
        .default([])
        .meta({ description: 'Additional includes for the Committee response.' })
        .exactOptional(),
      apikey: z.string().exactOptional(),
    }),
  )
  .output(CommitteeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
