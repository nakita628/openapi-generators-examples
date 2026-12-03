import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateDomainMetadataResponseSchema } from '../components'

export const postUpdateDomainMetadata = os
  .route({
    method: 'POST',
    path: '/updateDomainMetadata',
    description: 'Updates domain metadata, such as DisplayName.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .min(1)
        .max(253)
        .meta({ description: 'The name of the domain.' }),
      DisplayName: z
        .string()
        .max(100)
        .meta({ description: 'The name to display.' })
        .exactOptional(),
    }),
  )
  .output(UpdateDomainMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
