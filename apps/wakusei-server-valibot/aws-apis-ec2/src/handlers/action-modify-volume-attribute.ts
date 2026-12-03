import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      AutoEnableIO: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Value: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The attribute value. The valid values are <code>true</code> or <code>false</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Describes a value for a resource attribute that is a Boolean value.'),
        ),
      ),
      VolumeId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyVolumeAttribute'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('ModifyVolumeAttribute'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
