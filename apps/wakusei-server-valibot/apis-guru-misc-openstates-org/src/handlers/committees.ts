import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jurisdiction: v.optional(
        v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
      ),
      classification: v.optional(CommitteeClassificationSchema),
      parent: v.optional(
        v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
      ),
      chamber: v.optional(
        v.pipe(
          OrgClassificationSchema,
          v.description('Chamber of committee, generally upper or lower.'),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
      ),
      apikey: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
    v.object({
      committee_id: v.string(),
      include: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
      ),
      apikey: v.optional(v.string()),
    }),
  )
  .output(CommitteeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
