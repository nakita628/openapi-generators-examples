import { os } from '@orpc/server'
import * as z from 'zod'

export const getCategorizedObjectNames = os
  .route({
    method: 'GET',
    path: '/categorized_object_names',
    tags: ['App'],
    summary: 'Get known object names by object type',
    description:
      '**Access:** Any authenticated user.\n\nReturns the sub labels and attributes this install can attach,\n    grouped by object type. Unlike /sub_labels, which reflects what has already been\n    detected, this reads the config and model files, so it covers recognized face\n    names, named license plates, custom object classification categories, and the\n    detector attributes of tracked objects.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      object_type: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
