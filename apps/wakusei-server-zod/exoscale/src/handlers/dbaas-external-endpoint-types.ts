import { os } from '@orpc/server'
import * as z from 'zod'
import { EnumExternalEndpointTypesSchema } from '../components'

export const getDbaasExternalEndpointTypes = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-types',
    tags: ['dbaas'],
    description:
      '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
    successDescription: '200',
  })
  .output(
    z.object({
      'endpoint-types': z
        .array(
          z.object({
            type: EnumExternalEndpointTypesSchema.exactOptional(),
            'service-types': z.array(z.string()).exactOptional(),
            title: z.string().exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
