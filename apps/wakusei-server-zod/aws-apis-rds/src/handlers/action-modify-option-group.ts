import { os } from '@orpc/server'
import * as z from 'zod'
import { OptionConfigurationSchema, StringSchema } from '../components'

export const getActionModifyOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyOptionGroup',
    description: 'Modifies an existing option group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OptionGroupName: z.string(),
      OptionsToInclude: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(OptionConfigurationSchema, z.any())),
        )
        .exactOptional(),
      OptionsToRemove: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      ApplyImmediately: z.stringbool().exactOptional(),
      Action: z.literal('ModifyOptionGroup'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyOptionGroup = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyOptionGroup',
    description: 'Modifies an existing option group.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyOptionGroup'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
