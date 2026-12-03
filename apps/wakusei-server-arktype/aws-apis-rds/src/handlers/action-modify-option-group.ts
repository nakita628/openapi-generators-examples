import { os } from '@orpc/server'
import { type } from 'arktype'
import { OptionConfigurationSchema, StringSchema } from '../components'

export const getActionModifyOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyOptionGroup',
    description: 'Modifies an existing option group.',
    successDescription: 'Success',
  })
  .input(
    type({
      OptionGroupName: type('string'),
      'OptionsToInclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(OptionConfigurationSchema).and('unknown')).array(),
      ),
      'OptionsToRemove?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyOptionGroup'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'ModifyOptionGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
