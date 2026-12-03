import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetOrgStackRegions200ResponseSchema } from '../components'

export const getOrgStackRegions = os
  .route({ method: 'GET', path: '/org-stack-regions', tags: ['org-stack-regions'] })
  .input(
    v.object({
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      regionSlugOrId: v.optional(v.string()),
    }),
  )
  .output(GetOrgStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
