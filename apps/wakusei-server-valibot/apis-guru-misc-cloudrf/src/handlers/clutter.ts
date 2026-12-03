import { os } from '@orpc/server'
import * as v from 'valibot'
import { FeatureSchema } from '../components'

export const postClutterAdd = os
  .route({
    method: 'POST',
    path: '/clutter/add',
    tags: ['Manage'],
    summary: 'Upload clutter data as GeoJSON',
    description:
      'Upload GeoJSON lineString and polygon features to your account. The height property is in metres and the material code / type / attenuation are.. 1\tTrees –\t0.25,2Trees +\t0.5,3\tTimber –\t1.0,4\tTimber +\t1.5,5\tBrick – \t1.5,6\tBrick +\t2.0,7\tConcrete –\t3.0,8\tConcrete +\t4.0,9\tMetal\t6.0',
    successDescription: 'Request OK',
  })
  .input(
    v.object({
      features: v.optional(v.array(FeatureSchema)),
      name: v.optional(v.string(), 'Clutter'),
      type: v.optional(v.string(), 'FeatureCollection'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
