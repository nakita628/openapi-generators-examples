import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

export const getAssociationsSecurityControlId = os
  .route({
    method: 'GET',
    path: '/associations#SecurityControlId',
    description:
      ' Specifies whether a control is currently enabled or disabled in each enabled standard in the calling account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SecurityControlId: v.pipe(v.string(), v.regex(/.*\S.*/)),
      NextToken: v.optional(v.string()),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
    }),
  )
  .output(ListStandardsControlAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
