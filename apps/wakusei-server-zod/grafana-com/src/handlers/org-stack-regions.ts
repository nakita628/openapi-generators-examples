import { os } from '@orpc/server'
import * as z from 'zod'
import { GetOrgStackRegions200ResponseSchema } from '../components'

export const getOrgStackRegions = os
  .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
  .input(
    z.object({
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      regionSlugOrId: z.string().exactOptional(),
    }),
  )
  .output(GetOrgStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
