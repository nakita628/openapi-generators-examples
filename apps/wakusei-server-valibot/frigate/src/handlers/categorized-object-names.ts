import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      object_type: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.null(),
          ),
        ]),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
