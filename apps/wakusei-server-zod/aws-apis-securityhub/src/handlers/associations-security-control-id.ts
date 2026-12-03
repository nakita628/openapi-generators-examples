import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      SecurityControlId: z.string().regex(/.*\S.*/),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListStandardsControlAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
