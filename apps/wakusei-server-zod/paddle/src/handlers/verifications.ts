import { os } from '@orpc/server'
import * as z from 'zod'
import {
  MetaSchema,
  PaginatedMetaSchema,
  VerificationIdSchema,
  VerificationSchema,
  VerificationTypeSchema,
} from '../components'

export const getVerifications = os
  .route({
    method: 'GET',
    path: '/verifications',
    tags: ['Verifications'],
    summary: 'List verifications',
    description:
      "Returns a paginated list of verifications. Use the query parameters to page through results.\n\nFilter by `verification_type=onboarding` and use the returned verification's `status` to check whether your account is ready for live payments or needs action.",
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      verification_type: VerificationTypeSchema.exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(VerificationSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVerificationsVerificationId = os
  .route({
    method: 'GET',
    path: '/verifications/{verification_id}',
    tags: ['Verifications'],
    summary: 'Get a verification',
    description:
      'Returns a verification using its ID.\n\nThe response includes the verification steps.',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ verification_id: VerificationIdSchema }))
  .output(z.object({ data: VerificationSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
