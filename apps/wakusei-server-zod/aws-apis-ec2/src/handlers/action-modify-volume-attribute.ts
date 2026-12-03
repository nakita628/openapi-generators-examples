import { os } from '@orpc/server'
import * as z from 'zod'
import { BooleanSchema } from '../components'

export const getActionModifyVolumeAttribute = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyVolumeAttribute',
    description:
      '<p>Modifies a volume attribute.</p> <p>By default, all I/O operations for the volume are suspended when the data on the volume is determined to be potentially inconsistent, to prevent undetectable, latent data corruption. The I/O access to the volume can be resumed by first enabling I/O access and then checking the data consistency on your volume.</p> <p>You can change the default behavior to resume I/O operations. We recommend that you change this only for boot volumes or for volumes that are stateless or disposable.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AutoEnableIO: z
        .object({
          Value: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Describes a value for a resource attribute that is a Boolean value.',
        })
        .exactOptional(),
      VolumeId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('ModifyVolumeAttribute'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyVolumeAttribute = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyVolumeAttribute',
    description:
      '<p>Modifies a volume attribute.</p> <p>By default, all I/O operations for the volume are suspended when the data on the volume is determined to be potentially inconsistent, to prevent undetectable, latent data corruption. The I/O access to the volume can be resumed by first enabling I/O access and then checking the data consistency on your volume.</p> <p>You can change the default behavior to resume I/O operations. We recommend that you change this only for boot volumes or for volumes that are stateless or disposable.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyVolumeAttribute'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
