import { os } from '@orpc/server'
import * as v from 'valibot'
import { OptionConfigurationSchema, StringSchema } from '../components'

export const getActionModifyOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyOptionGroup',
    description: 'Modifies an existing option group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OptionGroupName: v.string(),
      OptionsToInclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([OptionConfigurationSchema, v.any()])),
        ),
      ),
      OptionsToRemove: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      ApplyImmediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyOptionGroup'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('ModifyOptionGroup'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
