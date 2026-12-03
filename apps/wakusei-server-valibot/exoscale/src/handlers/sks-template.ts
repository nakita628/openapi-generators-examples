import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSksTemplateKubeVersionVariant = os
  .route({
    method: 'GET',
    path: '/sks-template/{kube-version}/{variant}',
    tags: ['nodepool-template'],
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    successDescription: '200',
  })
  .input(v.object({ 'kube-version': v.string(), variant: v.picklist(['standard', 'nvidia']) }))
  .output(
    v.partial(
      v.object({
        'active-template': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
